import 'reflect-metadata';
import bcrypt from 'bcryptjs';
import { AppDataSource } from './data-source.js';
import { StaffRole, StaffUser } from './entities.js';

/**
 * Creates (or resets) a staff admin account. There is no default password anywhere.
 *
 *   npm run create-admin -- you@company.com "A-long-password" "Your Name"
 *
 * Values can also come from ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME.
 */
const [argEmail, argPassword, argName] = process.argv.slice(2);
const email = (argEmail ?? process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
const password = argPassword ?? process.env.ADMIN_PASSWORD ?? '';
const fullName = argName ?? process.env.ADMIN_NAME ?? 'Administrator';

if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
  console.error('A valid email is required: npm run create-admin -- <email> <password> [name]');
  process.exit(1);
}
if (password.length < 12) {
  console.error('Password must be at least 12 characters.');
  process.exit(1);
}

await AppDataSource.initialize();
try {
  const repo = AppDataSource.getRepository(StaffUser);
  const hash = await bcrypt.hash(password, 12);
  const existing = await repo.findOne({ where: { email } });
  if (existing) {
    await repo.update(existing.id, {
      password_hash: hash,
      role: StaffRole.Admin,
      is_active: true,
      token_version: () => 'token_version + 1',
    } as never);
    console.log(`Admin updated: ${email}`);
  } else {
    await repo.save(repo.create({ email, password_hash: hash, full_name: fullName, role: StaffRole.Admin }));
    console.log(`Admin created: ${email}`);
  }
} finally {
  await AppDataSource.destroy();
}
