import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  nzOpenBanking: {
    clientId: process.env.NZ_OPEN_BANKING_CLIENT_ID || '',
    clientSecret: process.env.NZ_OPEN_BANKING_CLIENT_SECRET || '',
    redirectUri: process.env.NZ_OPEN_BANKING_REDIRECT_URI || '',
    authUrl: process.env.NZ_OPEN_BANKING_AUTH_URL || '',
    tokenUrl: process.env.NZ_OPEN_BANKING_TOKEN_URL || '',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
  },
};

