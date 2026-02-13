import { useData } from '../context/DataContext';
import { DollarSign, TrendingUp, TrendingDown, AlertTriangle, Calendar, Sparkles } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState } from 'react';
import { categoryColors } from '../data/mockData';

export default function Dashboard() {
  const { transactions, budgets, filters, setFilters, impulseSpendingAlert } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Calculate key metrics
  const currentMonthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === 1 && date.getFullYear() === 2026; // February 2026
  });

  const totalIncome = currentMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = Math.abs(
    currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const netBalance = totalIncome - totalExpenses;

  const impulseSpending = Math.abs(
    currentMonthTransactions
      .filter(t => t.isImpulse)
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const recurringExpenses = Math.abs(
    currentMonthTransactions
      .filter(t => t.isRecurring && t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  // Prepare chart data
  const categoryData = budgets.map(b => ({
    category: b.category,
    spent: b.spent,
    remaining: Math.max(0, b.limit - b.spent),
    limit: b.limit,
    color: b.color,
  }));

  const spendingByCategory = budgets
    .filter(b => b.spent > 0)
    .map(b => ({
      name: b.category,
      value: b.spent,
      color: b.color,
    }));

  // Daily spending trend
  const dailySpending = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const day = new Date(t.date).getDate();
      const existing = acc.find(item => item.day === day);
      if (existing) {
        existing.amount += Math.abs(t.amount);
      } else {
        acc.push({ day, amount: Math.abs(t.amount) });
      }
      return acc;
    }, [] as { day: number; amount: number }[])
    .sort((a, b) => a.day - b.day);

  const handleCategoryClick = (category: string) => {
    if (selectedCategory === category) {
      setSelectedCategory(null);
      setFilters({ ...filters, categories: [] });
    } else {
      setSelectedCategory(category);
      setFilters({ ...filters, categories: [category] });
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Welcome back! 👋</h2>
            <p className="text-blue-100 mb-4">Here's your financial overview for February 2026</p>
            <div className="flex flex-wrap gap-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <p className="text-xs text-blue-100">Days left in month</p>
                <p className="text-xl font-semibold">15</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <p className="text-xs text-blue-100">Budget health</p>
                <p className="text-xl font-semibold">{((netBalance / totalIncome) * 100).toFixed(0)}%</p>
              </div>
            </div>
          </div>
          <Calendar className="w-12 h-12 text-blue-100" />
        </div>
      </div>

      {/* AuDHD-Specific Alerts */}
      {impulseSpendingAlert && impulseSpending > 100 && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-1">Impulse Spending Notice</h3>
              <p className="text-sm text-amber-800 dark:text-amber-200 mb-2">
                You've spent ${impulseSpending.toFixed(2)} on impulse purchases this month. 
                Taking a moment to pause before purchasing can help manage your budget better.
              </p>
              <button
                onClick={() => setFilters({ ...filters, showImpulseOnly: true })}
                className="text-sm font-medium text-amber-900 dark:text-amber-100 hover:text-amber-700 dark:hover:text-amber-300 underline"
              >
                View impulse purchases →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-600 dark:text-slate-400">Total Income</p>
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <p className="text-2xl font-semibold text-slate-900 dark:text-white">${totalIncome.toFixed(2)}</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-1">+0% from last month</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-600 dark:text-slate-400">Total Expenses</p>
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
          </div>
          <p className="text-2xl font-semibold text-slate-900 dark:text-white">${totalExpenses.toFixed(2)}</p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Across {budgets.length} categories</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-600 dark:text-slate-400">Net Balance</p>
            <div className={`w-10 h-10 ${netBalance >= 0 ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-orange-100 dark:bg-orange-900/30'} rounded-lg flex items-center justify-center`}>
              <DollarSign className={`w-5 h-5 ${netBalance >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'}`} />
            </div>
          </div>
          <p className={`text-2xl font-semibold ${netBalance >= 0 ? 'text-slate-900 dark:text-white' : 'text-orange-600 dark:text-orange-400'}`}>
            ${netBalance.toFixed(2)}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{netBalance >= 0 ? 'Saving well!' : 'Over budget'}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-600 dark:text-slate-400">Impulse Spending</p>
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <p className="text-2xl font-semibold text-slate-900 dark:text-white">${impulseSpending.toFixed(2)}</p>
          <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">{((impulseSpending / totalExpenses) * 100).toFixed(1)}% of expenses</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending by Category */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Spending by Category</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Click on a category to filter transactions</p>
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={spendingByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={false}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                  onClick={(data) => handleCategoryClick(data.name)}
                  style={{ cursor: 'pointer' }}
                >
                  {spendingByCategory.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color} 
                      opacity={selectedCategory && selectedCategory !== entry.name ? 0.3 : 1}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `$${value.toFixed(2)}`}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Custom Legend */}
            <div className="flex-shrink-0 w-full lg:w-auto">
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                {spendingByCategory.map((entry, index) => {
                  const percentage = (entry.value / spendingByCategory.reduce((sum, item) => sum + item.value, 0)) * 100;
                  return (
                    <button
                      key={entry.name}
                      onClick={() => handleCategoryClick(entry.name)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all hover:bg-slate-50 dark:hover:bg-slate-700 ${
                        selectedCategory === entry.name ? 'bg-slate-100 dark:bg-slate-700 ring-2 ring-blue-500' : ''
                      }`}
                      style={{
                        opacity: selectedCategory && selectedCategory !== entry.name ? 0.4 : 1,
                      }}
                    >
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: entry.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{entry.name}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">${entry.value.toFixed(2)} ({percentage.toFixed(0)}%)</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Daily Spending Trend */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Daily Spending Trend</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Track your spending patterns this month</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailySpending}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="day" 
                stroke="#64748b"
                tick={{ fontSize: 12 }}
                label={{ value: 'Day of Month', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                stroke="#64748b"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip formatter={(value: number) => [`$${value.toFixed(2)}`, 'Spent']} />
              <Line 
                type="monotone" 
                dataKey="amount" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Budget Progress */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 lg:col-span-2">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Budget Progress by Category</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Visual breakdown of spending vs. budget limits</p>
          <ResponsiveContainer width="100%" height={500}>
            <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 20, bottom: 120 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="category" 
                stroke="#64748b"
                tick={{ fontSize: 11 }}
                angle={-45}
                textAnchor="end"
                interval={0}
                height={100}
              />
              <YAxis 
                stroke="#64748b"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Legend />
              <Bar 
                dataKey="spent" 
                stackId="a"
                fill="#3b82f6" 
                name="Spent"
                onClick={(data) => handleCategoryClick(data.category)}
                style={{ cursor: 'pointer' }}
              />
              <Bar 
                dataKey="remaining" 
                stackId="a"
                fill="#e2e8f0" 
                name="Remaining"
                onClick={(data) => handleCategoryClick(data.category)}
                style={{ cursor: 'pointer' }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recurring Expenses Summary */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Recurring Expenses</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Predictable monthly costs</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-semibold text-slate-900 dark:text-white">${recurringExpenses.toFixed(2)}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">per month</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {currentMonthTransactions
            .filter(t => t.isRecurring && t.type === 'expense')
            .map(transaction => (
              <div key={transaction.id} className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">{transaction.category}</p>
                <p className="font-semibold text-slate-900 dark:text-white">${Math.abs(transaction.amount).toFixed(2)}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{transaction.description}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}