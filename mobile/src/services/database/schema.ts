export const SCHEMA_VERSION = 1;

export const CREATE_TABLES = {
  users: `
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      name TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `,
  accounts: `
    CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY,
      account_number TEXT NOT NULL,
      account_name TEXT NOT NULL,
      account_type TEXT NOT NULL,
      balance REAL NOT NULL DEFAULT 0,
      currency TEXT NOT NULL DEFAULT 'NZD',
      bank_name TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `,
  transactions: `
    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY,
      account_id TEXT NOT NULL,
      amount REAL NOT NULL,
      currency TEXT NOT NULL DEFAULT 'NZD',
      description TEXT NOT NULL,
      category TEXT,
      date TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('debit', 'credit')),
      merchant TEXT,
      reference TEXT,
      synced INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
    );
  `,
  categories: `
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      icon TEXT,
      color TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `,
  budgets: `
    CREATE TABLE IF NOT EXISTS budgets (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT,
      amount REAL NOT NULL,
      period TEXT NOT NULL CHECK(period IN ('daily', 'weekly', 'monthly', 'yearly')),
      start_date TEXT NOT NULL,
      end_date TEXT,
      currency TEXT NOT NULL DEFAULT 'NZD',
      spent REAL NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `,
  budget_transactions: `
    CREATE TABLE IF NOT EXISTS budget_transactions (
      id TEXT PRIMARY KEY,
      budget_id TEXT NOT NULL,
      transaction_id TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (budget_id) REFERENCES budgets(id) ON DELETE CASCADE,
      FOREIGN KEY (transaction_id) REFERENCES transactions(id) ON DELETE CASCADE,
      UNIQUE(budget_id, transaction_id)
    );
  `,
};

export const CREATE_INDEXES = {
  transactions_account_date: `
    CREATE INDEX IF NOT EXISTS idx_transactions_account_date 
    ON transactions(account_id, date DESC);
  `,
  transactions_category: `
    CREATE INDEX IF NOT EXISTS idx_transactions_category 
    ON transactions(category);
  `,
  transactions_synced: `
    CREATE INDEX IF NOT EXISTS idx_transactions_synced 
    ON transactions(synced);
  `,
  budgets_category: `
    CREATE INDEX IF NOT EXISTS idx_budgets_category 
    ON budgets(category);
  `,
  budgets_period: `
    CREATE INDEX IF NOT EXISTS idx_budgets_period 
    ON budgets(period, start_date);
  `,
};

