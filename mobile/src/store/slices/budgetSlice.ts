import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { config } from '../../config';

export interface Budget {
  id: string;
  name: string;
  category?: string;
  amount: number;
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  startDate: string;
  endDate?: string;
  currency: string;
  spent: number;
  createdAt: string;
  updatedAt: string;
}

export interface BudgetState {
  budgets: Budget[];
  isLoading: boolean;
  error: string | null;
}

// Demo data for placeholder view
const now = new Date();
const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

const demoBudget: Budget = {
  id: 'demo-budget-1',
  name: 'Monthly Spending Budget',
  category: 'general',
  amount: 5000,
  period: 'monthly',
  startDate: startOfMonth.toISOString(),
  endDate: endOfMonth.toISOString(),
  currency: 'USD',
  spent: 3500, // 70% spent to show orange gradient
  createdAt: startOfMonth.toISOString(),
  updatedAt: now.toISOString(),
};

const initialState: BudgetState = config.isDemoMode
  ? {
      budgets: [demoBudget], // Demo budget showing 70% usage
      isLoading: false,
      error: null,
    }
  : {
      budgets: [],
      isLoading: false,
      error: null,
    };

const budgetSlice = createSlice({
  name: 'budgets',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setBudgets: (state, action: PayloadAction<Budget[]>) => {
      state.budgets = action.payload;
    },
    addBudget: (state, action: PayloadAction<Budget>) => {
      const existingIndex = state.budgets.findIndex(
        (b) => b.id === action.payload.id
      );
      if (existingIndex >= 0) {
        state.budgets[existingIndex] = action.payload;
      } else {
        state.budgets.push(action.payload);
      }
    },
    updateBudget: (
      state,
      action: PayloadAction<{ id: string; updates: Partial<Budget> }>
    ) => {
      const index = state.budgets.findIndex(
        (b) => b.id === action.payload.id
      );
      if (index >= 0) {
        state.budgets[index] = {
          ...state.budgets[index],
          ...action.payload.updates,
        };
      }
    },
    deleteBudget: (state, action: PayloadAction<string>) => {
      state.budgets = state.budgets.filter((b) => b.id !== action.payload);
    },
    updateBudgetSpent: (
      state,
      action: PayloadAction<{ id: string; spent: number }>
    ) => {
      const index = state.budgets.findIndex(
        (b) => b.id === action.payload.id
      );
      if (index >= 0) {
        state.budgets[index].spent = action.payload.spent;
      }
    },
  },
});

export const {
  setLoading,
  setError,
  setBudgets,
  addBudget,
  updateBudget,
  deleteBudget,
  updateBudgetSpent,
} = budgetSlice.actions;
export default budgetSlice.reducer;

