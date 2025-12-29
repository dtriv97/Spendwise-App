import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3002,
  nodeEnv: process.env.NODE_ENV || 'development',
  nzOpenBanking: {
    apiUrl: process.env.NZ_OPEN_BANKING_API_URL || '',
    clientId: process.env.NZ_OPEN_BANKING_CLIENT_ID || '',
    clientSecret: process.env.NZ_OPEN_BANKING_CLIENT_SECRET || '',
  },
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
  },
};

