import { format } from 'date-fns';
import currency from 'currency.js';
import { nanoid } from 'nanoid';

export const formatCurrency = (
  amount: number,
  currencyCode: string = 'NZD'
): string => {
  return currency(amount, {
    symbol: getCurrencySymbol(currencyCode),
    decimal: '.',
    separator: ',',
    precision: 2,
  }).format();
};

const getCurrencySymbol = (code: string): string => {
  const symbols: Record<string, string> = {
    NZD: '$',
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    AUD: 'A$',
    CAD: 'C$',
  };
  return symbols[code] || code;
};

export const formatDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'MMM d, yyyy');
};

export const formatDateTime = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'MMM d, yyyy, HH:mm');
};

export const generateId = (): string => {
  return nanoid();
};

export const calculateBudgetProgress = (
  spent: number,
  budget: number
): number => {
  if (budget === 0) return 0;
  return Math.min((spent / budget) * 100, 100);
};

export const isOverBudget = (spent: number, budget: number): boolean => {
  return spent > budget;
};
