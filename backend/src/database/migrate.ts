import 'reflect-metadata';
import { AppDataSource } from './data-source.js';

/** `npm run migration:run` / `npm run migration:revert` (runs against the compiled dist). */
const direction = process.argv[2] === 'revert' ? 'revert' : 'run';

await AppDataSource.initialize();
try {
  if (direction === 'revert') {
    await AppDataSource.undoLastMigration({ transaction: 'all' });
    console.log('Reverted the last migration.');
  } else {
    const done = await AppDataSource.runMigrations({ transaction: 'all' });
    console.log(done.length ? `Applied: ${done.map((m) => m.name).join(', ')}` : 'Database is up to date.');
  }
} finally {
  await AppDataSource.destroy();
}
