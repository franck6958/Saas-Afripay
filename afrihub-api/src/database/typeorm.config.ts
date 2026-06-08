import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import type { AppConfig } from '../config/configuration';

/**
 * Construit les options TypeORM selon le driver configuré.
 * - dev  : SQLite (zéro infra, synchronize)
 * - prod : PostgreSQL (ledger transactionnel, cf. cahier §6)
 * Les entités sont chargées par glob pour rester portables entre les deux.
 */
export function buildTypeOrmOptions(config: ConfigService): TypeOrmModuleOptions {
  const db = config.get<AppConfig['db']>('db')!;
  const common = {
    autoLoadEntities: true,
    synchronize: db.synchronize,
    logging: db.logging,
  };

  if (db.driver === 'postgres') {
    return {
      type: 'postgres',
      host: db.host,
      port: db.port,
      username: db.username,
      password: db.password,
      database: db.database,
      ...common,
    };
  }

  return {
    type: 'better-sqlite3',
    database: db.sqlitePath,
    ...common,
  };
}
