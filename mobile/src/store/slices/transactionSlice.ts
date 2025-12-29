import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { config } from '../../config';

export interface Transaction {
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
  synced: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionState {
  transactions: Transaction[];
  accounts: Account[];
  isLoading: boolean;
  lastSyncDate: string | null;
  error: string | null;
}

export interface Account {
  id: string;
  accountNumber: string;
  accountName: string;
  accountType: string;
  balance: number;
  currency: string;
  bankName?: string;
}

// Demo data for placeholder view
const now = new Date();
const demoAccount: Account = {
  id: 'demo-account-1',
  accountNumber: '****1234',
  accountName: 'Main Checking Account',
  accountType: 'checking',
  balance: 5420.75,
  currency: 'USD',
  bankName: 'Demo Bank',
};

const demoTransactions: Transaction[] = [
  {
    id: 'demo-txn-1',
    accountId: demoAccount.id,
    amount: 1250.00,
    currency: 'USD',
    description: 'Salary Deposit',
    category: 'income',
    date: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    type: 'credit',
    merchant: 'Employer Corp',
    synced: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'demo-txn-2',
    accountId: demoAccount.id,
    amount: 89.50,
    currency: 'USD',
    description: 'Grocery Store',
    category: 'food',
    date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    type: 'debit',
    merchant: 'Fresh Market',
    synced: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'demo-txn-3',
    accountId: demoAccount.id,
    amount: 45.00,
    currency: 'USD',
    description: 'Coffee Shop',
    category: 'food',
    date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    type: 'debit',
    merchant: 'Local Café',
    synced: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'demo-txn-4',
    accountId: demoAccount.id,
    amount: 250.00,
    currency: 'USD',
    description: 'Electricity Bill',
    category: 'utilities',
    date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    type: 'debit',
    merchant: 'Power Company',
    synced: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'demo-txn-5',
    accountId: demoAccount.id,
    amount: 15.99,
    currency: 'USD',
    description: 'Streaming Service',
    category: 'entertainment',
    date: now.toISOString(),
    type: 'debit',
    merchant: 'StreamCo',
    synced: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const initialState: TransactionState = config.isDemoMode
  ? {
      transactions: demoTransactions, // Demo transactions
      accounts: [demoAccount], // Demo account
      isLoading: false,
      lastSyncDate: now.toISOString(),
      error: null,
    }
  : {
      transactions: [],
      accounts: [],
      isLoading: false,
      lastSyncDate: null,
      error: null,
    };

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setAccounts: (state, action: PayloadAction<Account[]>) => {
      state.accounts = action.payload;
    },
    addAccount: (state, action: PayloadAction<Account>) => {
      const existingIndex = state.accounts.findIndex(
        (acc) => acc.id === action.payload.id
      );
      if (existingIndex >= 0) {
        state.accounts[existingIndex] = action.payload;
      } else {
        state.accounts.push(action.payload);
      }
    },
    setTransactions: (state, action: PayloadAction<Transaction[]>) => {
      state.transactions = action.payload;
    },
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      const existingIndex = state.transactions.findIndex(
        (t) => t.id === action.payload.id
      );
      if (existingIndex >= 0) {
        state.transactions[existingIndex] = action.payload;
      } else {
        state.transactions.push(action.payload);
      }
    },
    addTransactions: (state, action: PayloadAction<Transaction[]>) => {
      action.payload.forEach((transaction) => {
        const existingIndex = state.transactions.findIndex(
          (t) => t.id === transaction.id
        );
        if (existingIndex >= 0) {
          state.transactions[existingIndex] = transaction;
        } else {
          state.transactions.push(transaction);
        }
      });
    },
    updateTransaction: (
      state,
      action: PayloadAction<{ id: string; updates: Partial<Transaction> }>
    ) => {
      const index = state.transactions.findIndex(
        (t) => t.id === action.payload.id
      );
      if (index >= 0) {
        state.transactions[index] = {
          ...state.transactions[index],
          ...action.payload.updates,
        };
      }
    },
    setLastSyncDate: (state, action: PayloadAction<string>) => {
      state.lastSyncDate = action.payload;
    },
  },
});

export const {
  setLoading,
  setError,
  setAccounts,
  addAccount,
  setTransactions,
  addTransaction,
  addTransactions,
  updateTransaction,
  setLastSyncDate,
} = transactionSlice.actions;
export default transactionSlice.reducer;

