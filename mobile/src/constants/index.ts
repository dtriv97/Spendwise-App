export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    OAUTH: (provider: string) => `/auth/oauth/${provider}`,
  },
  BANK: {
    ACCOUNTS: '/bank/accounts',
    TRANSACTIONS: '/bank/transactions',
    ACCOUNT_DETAILS: (id: string) => `/bank/accounts/${id}`,
  },
  BUDGET: {
    BUDGETS: '/budget/budgets',
    BUDGET: (id: string) => `/budget/budgets/${id}`,
    CALCULATE: '/budget/calculate',
  },
} as const;

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
} as const;

export const CURRENCIES = {
  NZD: 'NZD',
} as const;

export const TRANSACTION_TYPES = {
  DEBIT: 'debit',
  CREDIT: 'credit',
} as const;

export const BUDGET_PERIODS = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
} as const;

