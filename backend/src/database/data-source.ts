import 'dotenv/config';
import { DataSource, type DataSourceOptions } from 'typeorm';
import { ALL_ENTITIES } from './entities.js';
import { MIGRATIONS } from './migrations/index.js';

/** Shared by the Nest app, the TypeORM CLI and the migrate / seed scripts. */
export function buildDataSourceOptions(env: NodeJS.ProcessEnv = process.env): DataSourceOptions {
  const url = env.DATABASE_URL;
  return {
    type: 'postgres',
    url,
    host: url ? undefined : (env.DB_HOST ?? 'localhost'),
    port: url ? undefined : Number(env.DB_PORT ?? 5433),
    username: url ? undefined : (env.DB_USER ?? 'careers'),
    password: url ? undefined : (env.DB_PASSWORD ?? 'careers'),
    database: url ? undefined : (env.DB_NAME ?? 'careers'),
    ssl: env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    entities: ALL_ENTITIES,
    migrations: MIGRATIONS,
    migrationsTableName: 'typeorm_migrations',
    uuidExtension: 'pgcrypto',
    synchronize: false,
    logging: env.DB_LOGGING === 'true',
  };
}

export const AppDataSource = new DataSource(buildDataSourceOptions());
