import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import type { AuthUser, JwtPayload } from '../../common/auth.js';
import { compact } from '../../common/pagination.js';
import { StaffRole, StaffUser } from '../../database/entities.js';
import { AuditService } from '../core/audit.service.js';
import type { ChangePasswordDto, CreateStaffDto, LoginDto, UpdateStaffDto } from './auth.dto.js';

/** Used to keep login timing the same whether or not the email exists. */
const DUMMY_HASH = bcrypt.hashSync('timing-equaliser-not-a-password', 12);

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(StaffUser) private readonly staff: Repository<StaffUser>,
    private readonly jwt: JwtService,
    private readonly audit: AuditService,
  ) {}

  private withSecrets(where: Partial<StaffUser>) {
    return this.staff
      .createQueryBuilder('u')
      .addSelect(['u.password_hash', 'u.token_version'])
      .where(where)
      .getOne();
  }

  async login(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();
    const user = await this.withSecrets({ email });
    const ok = await bcrypt.compare(dto.password, user?.password_hash ?? DUMMY_HASH);
    if (!user || !ok || !user.is_active) throw new UnauthorizedException('Email or password is incorrect.');

    await this.staff.update(user.id, { last_login_at: new Date() });
    const payload: JwtPayload = { sub: user.id, email: user.email, role: user.role, tv: user.token_version };
    await this.audit.record({ id: user.id, email: user.email, role: user.role, name: user.full_name }, 'login', 'staff_user', user.id);
    return { accessToken: await this.jwt.signAsync(payload), user: this.publicUser(user) };
  }

  async me(id: string) {
    const user = await this.staff.findOneBy({ id });
    if (!user) throw new NotFoundException();
    return this.publicUser(user);
  }

  async changePassword(actor: AuthUser, dto: ChangePasswordDto) {
    const user = await this.withSecrets({ id: actor.id });
    if (!user || !(await bcrypt.compare(dto.currentPassword, user.password_hash)))
      throw new BadRequestException('Your current password is incorrect.');
    await this.staff.update(user.id, {
      password_hash: await bcrypt.hash(dto.newPassword, 12),
      token_version: user.token_version + 1,
    });
    await this.audit.record(actor, 'change_password', 'staff_user', user.id);
    return { ok: true, message: 'Password changed. Please sign in again.' };
  }

  /* ---------- staff management (admins) ---------- */

  listStaff() {
    return this.staff.find({ order: { created_at: 'ASC' } });
  }

  staffOptions() {
    return this.staff.find({ where: { is_active: true }, select: { id: true, full_name: true }, order: { full_name: 'ASC' } });
  }

  async createStaff(actor: AuthUser, dto: CreateStaffDto) {
    const email = dto.email.trim().toLowerCase();
    if (await this.staff.exists({ where: { email } })) throw new ConflictException('A staff account with this email already exists.');
    const saved = await this.staff.save(
      this.staff.create({
        email,
        full_name: dto.full_name.trim(),
        role: dto.role,
        password_hash: await bcrypt.hash(dto.password, 12),
      }),
    );
    await this.audit.record(actor, 'create', 'staff_user', saved.id, { email, role: dto.role });
    return this.publicUser(saved);
  }

  async updateStaff(actor: AuthUser, id: string, dto: UpdateStaffDto) {
    const user = await this.withSecrets({ id });
    if (!user) throw new NotFoundException('Staff account not found.');
    if (id === actor.id && (dto.is_active === false || (dto.role && dto.role !== StaffRole.Admin)))
      throw new BadRequestException('You cannot deactivate or demote your own account.');
    if (user.role === StaffRole.Admin && (dto.is_active === false || (dto.role && dto.role !== StaffRole.Admin)))
      await this.assertAnotherAdmin(id);

    const patch: Partial<StaffUser> = compact({ full_name: dto.full_name?.trim(), role: dto.role, is_active: dto.is_active });
    // Password, role or access changes end that person's existing sessions.
    if (dto.password || dto.role !== undefined || dto.is_active === false) patch.token_version = user.token_version + 1;
    if (dto.password) patch.password_hash = await bcrypt.hash(dto.password, 12);
    await this.staff.update(id, patch);
    await this.audit.record(actor, 'update', 'staff_user', id, { ...dto, password: dto.password ? '(changed)' : undefined });
    return this.me(id);
  }

  async deleteStaff(actor: AuthUser, id: string) {
    if (id === actor.id) throw new BadRequestException('You cannot delete your own account.');
    const user = await this.staff.findOneBy({ id });
    if (!user) throw new NotFoundException('Staff account not found.');
    if (user.role === StaffRole.Admin) await this.assertAnotherAdmin(id);
    await this.staff.delete(id);
    await this.audit.record(actor, 'delete', 'staff_user', id, { email: user.email });
    return { ok: true };
  }

  private async assertAnotherAdmin(exceptId: string) {
    const others = await this.staff
      .createQueryBuilder('u')
      .where('u.role = :role AND u.is_active AND u.id <> :id', { role: StaffRole.Admin, id: exceptId })
      .getCount();
    if (!others) throw new BadRequestException('There must always be at least one active admin.');
  }

  private publicUser(u: StaffUser) {
    return {
      id: u.id,
      email: u.email,
      full_name: u.full_name,
      role: u.role,
      is_active: u.is_active,
      last_login_at: u.last_login_at,
      created_at: u.created_at,
    };
  }
}
