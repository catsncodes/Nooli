import { Transaction, Budget } from '../types';

export const categories = [
  'Groceries',
  'Restaurants',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Healthcare',
  'Utilities',
  'Housing',
  'Subscriptions',
  'Income',
  'Savings',
];

export const categoryColors: Record<string, string> = {
  Groceries: '#10b981',
  Restaurants: '#f59e0b',
  Transportation: '#3b82f6',
  Entertainment: '#8b5cf6',
  Shopping: '#ec4899',
  Healthcare: '#06b6d4',
  Utilities: '#6366f1',
  Housing: '#14b8a6',
  Subscriptions: '#a855f7',
  Income: '#22c55e',
  Savings: '#059669',
};

export const mockTransactions: Transaction[] = [
  // Recent transactions with some impulse buys
  { id: '1', date: '2026-02-13', description: 'Salary Deposit', amount: 4500, category: 'Income', type: 'income', isRecurring: true },
  { id: '2', date: '2026-02-12', description: 'Late night online shopping', amount: -89.99, category: 'Shopping', type: 'expense', isImpulse: true },
  { id: '3', date: '2026-02-12', description: 'Coffee & pastry', amount: -12.50, category: 'Restaurants', type: 'expense', isImpulse: true },
  { id: '4', date: '2026-02-11', description: 'Grocery Store', amount: -156.32, category: 'Groceries', type: 'expense' },
  { id: '5', date: '2026-02-10', description: 'Netflix Subscription', amount: -15.99, category: 'Subscriptions', type: 'expense', isRecurring: true },
  { id: '6', date: '2026-02-10', description: 'Spotify Premium', amount: -10.99, category: 'Subscriptions', type: 'expense', isRecurring: true },
  { id: '7', date: '2026-02-09', description: 'Uber ride', amount: -23.45, category: 'Transportation', type: 'expense' },
  { id: '8', date: '2026-02-08', description: 'Movie tickets', amount: -32.00, category: 'Entertainment', type: 'expense', isImpulse: true },
  { id: '9', date: '2026-02-08', description: 'Dinner at restaurant', amount: -67.80, category: 'Restaurants', type: 'expense' },
  { id: '10', date: '2026-02-07', description: 'Gas station', amount: -45.00, category: 'Transportation', type: 'expense' },
  { id: '11', date: '2026-02-06', description: 'Pharmacy', amount: -28.50, category: 'Healthcare', type: 'expense' },
  { id: '12', date: '2026-02-05', description: 'Electric Bill', amount: -120.00, category: 'Utilities', type: 'expense', isRecurring: true },
  { id: '13', date: '2026-02-05', description: 'Water Bill', amount: -45.00, category: 'Utilities', type: 'expense', isRecurring: true },
  { id: '14', date: '2026-02-04', description: 'Grocery Store', amount: -98.45, category: 'Groceries', type: 'expense' },
  { id: '15', date: '2026-02-03', description: 'Amazon impulse buy', amount: -145.99, category: 'Shopping', type: 'expense', isImpulse: true },
  { id: '16', date: '2026-02-02', description: 'Coffee shop', amount: -8.50, category: 'Restaurants', type: 'expense' },
  { id: '17', date: '2026-02-01', description: 'Rent Payment', amount: -1200.00, category: 'Housing', type: 'expense', isRecurring: true },
  
  // January transactions
  { id: '18', date: '2026-01-30', description: 'Grocery Store', amount: -134.67, category: 'Groceries', type: 'expense' },
  { id: '19', date: '2026-01-28', description: 'Concert tickets', amount: -85.00, category: 'Entertainment', type: 'expense', isImpulse: true },
  { id: '20', date: '2026-01-27', description: 'Lunch delivery', amount: -24.99, category: 'Restaurants', type: 'expense', isImpulse: true },
  { id: '21', date: '2026-01-25', description: 'Gym Membership', amount: -49.99, category: 'Healthcare', type: 'expense', isRecurring: true },
  { id: '22', date: '2026-01-23', description: 'Gas station', amount: -50.00, category: 'Transportation', type: 'expense' },
  { id: '23', date: '2026-01-20', description: 'Grocery Store', amount: -167.89, category: 'Groceries', type: 'expense' },
  { id: '24', date: '2026-01-18', description: 'New gadget', amount: -199.99, category: 'Shopping', type: 'expense', isImpulse: true },
  { id: '25', date: '2026-01-15', description: 'Salary Deposit', amount: 4500, category: 'Income', type: 'income', isRecurring: true },
  { id: '26', date: '2026-01-14', description: 'Streaming services bundle', amount: -24.99, category: 'Subscriptions', type: 'expense', isRecurring: true },
  { id: '27', date: '2026-01-12', description: 'Restaurant dinner', amount: -78.50, category: 'Restaurants', type: 'expense' },
  { id: '28', date: '2026-01-10', description: 'Netflix Subscription', amount: -15.99, category: 'Subscriptions', type: 'expense', isRecurring: true },
  { id: '29', date: '2026-01-10', description: 'Spotify Premium', amount: -10.99, category: 'Subscriptions', type: 'expense', isRecurring: true },
  { id: '30', date: '2026-01-08', description: 'Uber rides', amount: -34.50, category: 'Transportation', type: 'expense' },
  { id: '31', date: '2026-01-07', description: 'Grocery Store', amount: -142.33, category: 'Groceries', type: 'expense' },
  { id: '32', date: '2026-01-05', description: 'Electric Bill', amount: -135.00, category: 'Utilities', type: 'expense', isRecurring: true },
  { id: '33', date: '2026-01-05', description: 'Water Bill', amount: -45.00, category: 'Utilities', type: 'expense', isRecurring: true },
  { id: '34', date: '2026-01-03', description: 'Impulse online shopping', amount: -67.99, category: 'Shopping', type: 'expense', isImpulse: true },
  { id: '35', date: '2026-01-01', description: 'Rent Payment', amount: -1200.00, category: 'Housing', type: 'expense', isRecurring: true },
];

export const mockBudgets: Budget[] = [
  { category: 'Groceries', limit: 600, spent: 389.77, color: categoryColors.Groceries },
  { category: 'Restaurants', limit: 200, spent: 113.79, color: categoryColors.Restaurants },
  { category: 'Transportation', limit: 250, spent: 68.45, color: categoryColors.Transportation },
  { category: 'Entertainment', limit: 150, spent: 32.00, color: categoryColors.Entertainment },
  { category: 'Shopping', limit: 300, spent: 235.98, color: categoryColors.Shopping },
  { category: 'Healthcare', limit: 200, spent: 28.50, color: categoryColors.Healthcare },
  { category: 'Utilities', limit: 200, spent: 165.00, color: categoryColors.Utilities },
  { category: 'Housing', limit: 1200, spent: 1200.00, color: categoryColors.Housing },
  { category: 'Subscriptions', limit: 100, spent: 42.97, color: categoryColors.Subscriptions },
];
