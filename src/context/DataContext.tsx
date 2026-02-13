import { createContext, useContext, useState, ReactNode } from 'react';
import { Transaction, Budget, Filter } from '../types';
import { mockTransactions, mockBudgets } from '../data/mockData';

interface DataContextType {
  transactions: Transaction[];
  budgets: Budget[];
  filters: Filter;
  setFilters: (filters: Filter) => void;
  resetFilters: () => void;
  getFilteredTransactions: () => Transaction[];
  impulseSpendingAlert: boolean;
  setImpulseSpendingAlert: (value: boolean) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const defaultFilters: Filter = {
  categories: [],
  dateRange: null,
  minAmount: null,
  maxAmount: null,
  type: 'all',
  showImpulseOnly: false,
  showRecurringOnly: false,
};

export function DataProvider({ children }: { children: ReactNode }) {
  const [transactions] = useState<Transaction[]>(mockTransactions);
  const [budgets] = useState<Budget[]>(mockBudgets);
  const [filters, setFilters] = useState<Filter>(defaultFilters);
  const [impulseSpendingAlert, setImpulseSpendingAlert] = useState(true);

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  const getFilteredTransactions = () => {
    return transactions.filter(transaction => {
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(transaction.category)) {
        return false;
      }

      // Date range filter
      if (filters.dateRange) {
        const transactionDate = new Date(transaction.date);
        const startDate = new Date(filters.dateRange.start);
        const endDate = new Date(filters.dateRange.end);
        if (transactionDate < startDate || transactionDate > endDate) {
          return false;
        }
      }

      // Amount filters
      if (filters.minAmount !== null && Math.abs(transaction.amount) < filters.minAmount) {
        return false;
      }
      if (filters.maxAmount !== null && Math.abs(transaction.amount) > filters.maxAmount) {
        return false;
      }

      // Type filter
      if (filters.type !== 'all' && transaction.type !== filters.type) {
        return false;
      }

      // Impulse filter
      if (filters.showImpulseOnly && !transaction.isImpulse) {
        return false;
      }

      // Recurring filter
      if (filters.showRecurringOnly && !transaction.isRecurring) {
        return false;
      }

      return true;
    });
  };

  return (
    <DataContext.Provider
      value={{
        transactions,
        budgets,
        filters,
        setFilters,
        resetFilters,
        getFilteredTransactions,
        impulseSpendingAlert,
        setImpulseSpendingAlert,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
