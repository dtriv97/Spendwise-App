import * as SQLite from 'expo-sqlite';
import { CREATE_TABLES, CREATE_INDEXES, SCHEMA_VERSION } from './schema';

class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;
  private isInitialized = false;

  async initialize(): Promise<void> {
    if (this.isInitialized && this.db) {
      return;
    }

    try {
      this.db = await SQLite.openDatabaseAsync('spendwise.db');
      
      // Enable foreign keys
      await this.db.execAsync('PRAGMA foreign_keys = ON;');

      // Create tables
      await this.db.execAsync(CREATE_TABLES.users);
      await this.db.execAsync(CREATE_TABLES.accounts);
      await this.db.execAsync(CREATE_TABLES.categories);
      await this.db.execAsync(CREATE_TABLES.transactions);
      await this.db.execAsync(CREATE_TABLES.budgets);
      await this.db.execAsync(CREATE_TABLES.budget_transactions);

      // Create indexes
      await this.db.execAsync(CREATE_INDEXES.transactions_account_date);
      await this.db.execAsync(CREATE_INDEXES.transactions_category);
      await this.db.execAsync(CREATE_INDEXES.transactions_synced);
      await this.db.execAsync(CREATE_INDEXES.budgets_category);
      await this.db.execAsync(CREATE_INDEXES.budgets_period);

      this.isInitialized = true;
    } catch (error) {
      console.error('Database initialization error:', error);
      throw error;
    }
  }

  getDatabase(): SQLite.SQLiteDatabase {
    if (!this.db) {
      throw new Error('Database not initialized. Call initialize() first.');
    }
    return this.db;
  }

  async close(): Promise<void> {
    if (this.db) {
      await this.db.closeAsync();
      this.db = null;
      this.isInitialized = false;
    }
  }

  // User operations
  async saveUser(user: {
    id: string;
    email: string;
    name?: string;
  }): Promise<void> {
    const db = this.getDatabase();
    await db.runAsync(
      `INSERT OR REPLACE INTO users (id, email, name, updated_at) 
       VALUES (?, ?, ?, datetime('now'))`,
      [user.id, user.email, user.name || null]
    );
  }

  async getUser(id: string): Promise<any | null> {
    const db = this.getDatabase();
    const result = await db.getFirstAsync<any>(
      'SELECT * FROM users WHERE id = ?',
      [id]
    );
    return result || null;
  }

  // Account operations
  async saveAccount(account: {
    id: string;
    accountNumber: string;
    accountName: string;
    accountType: string;
    balance: number;
    currency: string;
    bankName?: string;
  }): Promise<void> {
    const db = this.getDatabase();
    await db.runAsync(
      `INSERT OR REPLACE INTO accounts 
       (id, account_number, account_name, account_type, balance, currency, bank_name, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
      [
        account.id,
        account.accountNumber,
        account.accountName,
        account.accountType,
        account.balance,
        account.currency,
        account.bankName || null,
      ]
    );
  }

  async getAccounts(): Promise<any[]> {
    const db = this.getDatabase();
    return await db.getAllAsync<any>('SELECT * FROM accounts ORDER BY account_name');
  }

  async getAccount(id: string): Promise<any | null> {
    const db = this.getDatabase();
    const result = await db.getFirstAsync<any>(
      'SELECT * FROM accounts WHERE id = ?',
      [id]
    );
    return result || null;
  }

  // Transaction operations
  async saveTransaction(transaction: {
    id: string;
    accountId: string;
    amount: number;
    currency: string;
    description: string;
    category?: string;
    date: string;
    type: 'debit' | 'credit';
    merchant?: string;
    reference?: string;
    synced?: boolean;
  }): Promise<void> {
    const db = this.getDatabase();
    await db.runAsync(
      `INSERT OR REPLACE INTO transactions 
       (id, account_id, amount, currency, description, category, date, type, merchant, reference, synced, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
      [
        transaction.id,
        transaction.accountId,
        transaction.amount,
        transaction.currency,
        transaction.description,
        transaction.category || null,
        transaction.date,
        transaction.type,
        transaction.merchant || null,
        transaction.reference || null,
        transaction.synced ? 1 : 0,
      ]
    );
  }

  async getTransactions(
    accountId?: string,
    limit?: number,
    offset?: number
  ): Promise<any[]> {
    const db = this.getDatabase();
    let query = 'SELECT * FROM transactions';
    const params: any[] = [];

    if (accountId) {
      query += ' WHERE account_id = ?';
      params.push(accountId);
    }

    query += ' ORDER BY date DESC';

    if (limit) {
      query += ' LIMIT ?';
      params.push(limit);
      if (offset) {
        query += ' OFFSET ?';
        params.push(offset);
      }
    }

    return await db.getAllAsync<any>(query, params);
  }

  async getUnsyncedTransactions(): Promise<any[]> {
    const db = this.getDatabase();
    return await db.getAllAsync<any>(
      'SELECT * FROM transactions WHERE synced = 0 ORDER BY date DESC'
    );
  }

  // Budget operations
  async saveBudget(budget: {
    id: string;
    name: string;
    category?: string;
    amount: number;
    period: 'daily' | 'weekly' | 'monthly' | 'yearly';
    startDate: string;
    endDate?: string;
    currency: string;
    spent?: number;
  }): Promise<void> {
    const db = this.getDatabase();
    await db.runAsync(
      `INSERT OR REPLACE INTO budgets 
       (id, name, category, amount, period, start_date, end_date, currency, spent, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
      [
        budget.id,
        budget.name,
        budget.category || null,
        budget.amount,
        budget.period,
        budget.startDate,
        budget.endDate || null,
        budget.currency,
        budget.spent || 0,
      ]
    );
  }

  async getBudgets(): Promise<any[]> {
    const db = this.getDatabase();
    return await db.getAllAsync<any>(
      'SELECT * FROM budgets ORDER BY created_at DESC'
    );
  }

  async getBudget(id: string): Promise<any | null> {
    const db = this.getDatabase();
    const result = await db.getFirstAsync<any>(
      'SELECT * FROM budgets WHERE id = ?',
      [id]
    );
    return result || null;
  }

  async deleteBudget(id: string): Promise<void> {
    const db = this.getDatabase();
    await db.runAsync('DELETE FROM budgets WHERE id = ?', [id]);
  }

  // Category operations
  async saveCategory(category: {
    id: string;
    name: string;
    icon?: string;
    color?: string;
  }): Promise<void> {
    const db = this.getDatabase();
    await db.runAsync(
      `INSERT OR REPLACE INTO categories (id, name, icon, color) 
       VALUES (?, ?, ?, ?)`,
      [category.id, category.name, category.icon || null, category.color || null]
    );
  }

  async getCategories(): Promise<any[]> {
    const db = this.getDatabase();
    return await db.getAllAsync<any>('SELECT * FROM categories ORDER BY name');
  }
}

export const databaseService = new DatabaseService();

