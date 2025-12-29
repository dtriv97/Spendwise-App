import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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

const initialState: BudgetState = {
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

