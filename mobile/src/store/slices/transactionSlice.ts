import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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

const initialState: TransactionState = {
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

