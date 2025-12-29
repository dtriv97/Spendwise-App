// Re-export types from store slices for convenience
export type { User, AuthState } from '@store/slices/authSlice';
export type {
  Transaction,
  TransactionState,
  Account,
} from '@store/slices/transactionSlice';
export type { Budget, BudgetState } from '@store/slices/budgetSlice';
export type { AppState } from '@store/slices/appSlice';

