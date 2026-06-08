export interface AppConfig {
  env: string;
  port: number;
  corsOrigins: string[];
  db: {
    driver: 'sqlite' | 'postgres';
    sqlitePath: string;
    host: string;
    port: number;
    username: string;
    password: string;
    database: string;
    synchronize: boolean;
    logging: boolean;
  };
  jwt: { secret: string; expiresIn: string };
  otp: { ttlSeconds: number; length: number; devEcho: boolean };
  fees: { aggregatorRate: number; platformRate: number; resellerRate: number; referralBonus: number };
  seed: boolean;
}

export default (): AppConfig => {
  const driver = (process.env.DB_DRIVER as 'sqlite' | 'postgres') || 'sqlite';
  return {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '4000', 10),
    corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:3000').split(','),
    db: {
      driver,
      sqlitePath: process.env.SQLITE_PATH || 'afrihub.dev.sqlite',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'afrihub',
      password: process.env.DB_PASSWORD || 'afrihub',
      database: process.env.DB_NAME || 'afrihub',
      // En dev (SQLite) on synchronise le schéma automatiquement.
      synchronize: process.env.DB_SYNCHRONIZE
        ? process.env.DB_SYNCHRONIZE === 'true'
        : driver === 'sqlite',
      logging: process.env.DB_LOGGING === 'true',
    },
    jwt: {
      secret: process.env.JWT_SECRET || 'dev-insecure-secret-change-me',
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
    otp: {
      ttlSeconds: parseInt(process.env.OTP_TTL_SECONDS || '300', 10),
      length: parseInt(process.env.OTP_LENGTH || '4', 10),
      // En dev, on renvoie le code OTP dans la réponse pour faciliter les tests.
      devEcho: (process.env.NODE_ENV || 'development') !== 'production',
    },
    fees: {
      aggregatorRate: parseFloat(process.env.FEE_AGGREGATOR_RATE || '0.02'),
      platformRate: parseFloat(process.env.FEE_PLATFORM_RATE || '0.05'),
      resellerRate: parseFloat(process.env.FEE_RESELLER_RATE || '0.015'),
      referralBonus: parseInt(process.env.REFERRAL_BONUS_XAF || '500', 10),
    },
    seed: process.env.SEED !== 'false',
  };
};
