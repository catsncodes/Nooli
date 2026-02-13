export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  isImpulse?: boolean;
  isRecurring?: boolean;
}

export interface Budget {
  category: string;
  limit: number;
  spent: number;
  color: string;
}

export interface Filter {
  categories: string[];
  dateRange: { start: string; end: string } | null;
  minAmount: number | null;
  maxAmount: number | null;
  type: 'all' | 'income' | 'expense';
  showImpulseOnly: boolean;
  showRecurringOnly: boolean;
}
