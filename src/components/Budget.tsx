import { useData } from '../context/DataContext';
import { TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';

export default function Budget() {
  const { budgets } = useData();

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const overallPercentage = (totalSpent / totalBudget) * 100;

  const sortedBudgets = [...budgets].sort((a, b) => {
    const aPercentage = (a.spent / a.limit) * 100;
    const bPercentage = (b.spent / b.limit) * 100;
    return bPercentage - aPercentage;
  });

  const getStatusIcon = (percentage: number) => {
    if (percentage >= 100) return <AlertCircle className="w-5 h-5 text-red-600" />;
    if (percentage >= 80) return <Clock className="w-5 h-5 text-amber-600" />;
    return <CheckCircle className="w-5 h-5 text-green-600" />;
  };

  const getStatusColor = (percentage: number) => {
    if (percentage >= 100) return 'text-red-600';
    if (percentage >= 80) return 'text-amber-600';
    return 'text-green-600';
  };

  const getBarColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-red-500';
    if (percentage >= 80) return 'bg-amber-500';
    return 'bg-blue-500';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Budget Overview</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Track your spending across all categories</p>
      </div>

      {/* Overall Budget Progress */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-blue-100 mb-1">Total Budget Progress</p>
            <p className="text-3xl font-semibold">{overallPercentage.toFixed(1)}%</p>
          </div>
          <TrendingUp className="w-12 h-12 text-blue-100" />
        </div>
        <div className="bg-white/20 rounded-full h-4 mb-3 overflow-hidden">
          <div
            className="bg-white h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(overallPercentage, 100)}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-blue-100">Spent: ${totalSpent.toFixed(2)}</span>
          <span className="text-blue-100">Budget: ${totalBudget.toFixed(2)}</span>
        </div>
      </div>

      {/* AuDHD Helpful Tip */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">💡 Budget Management Tip</h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          Color-coded categories help you quickly identify spending patterns. 
          Red means you're over budget, amber means you're close (80%+), and green means you're on track.
          Use this visual feedback to make informed spending decisions.
        </p>
      </div>

      {/* Category Budgets */}
      <div className="space-y-4">
        {sortedBudgets.map(budget => {
          const percentage = (budget.spent / budget.limit) * 100;
          const remaining = budget.limit - budget.spent;

          return (
            <div
              key={budget.category}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
                    style={{ backgroundColor: `${budget.color}20` }}
                  >
                    {budget.category === 'Groceries' ? '🛒' :
                     budget.category === 'Restaurants' ? '🍽️' :
                     budget.category === 'Transportation' ? '🚗' :
                     budget.category === 'Entertainment' ? '🎬' :
                     budget.category === 'Shopping' ? '🛍️' :
                     budget.category === 'Healthcare' ? '⚕️' :
                     budget.category === 'Utilities' ? '💡' :
                     budget.category === 'Housing' ? '🏠' :
                     budget.category === 'Subscriptions' ? '📱' : '💰'}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{budget.category}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {remaining >= 0 ? (
                        <span className="text-green-600 dark:text-green-400">${remaining.toFixed(2)} remaining</span>
                      ) : (
                        <span className="text-red-600 dark:text-red-400">${Math.abs(remaining).toFixed(2)} over budget</span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-1">
                    {getStatusIcon(percentage)}
                    <span className={`text-xl font-semibold ${getStatusColor(percentage)}`}>
                      {percentage.toFixed(0)}%
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    ${budget.spent.toFixed(2)} / ${budget.limit.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative">
                <div className="bg-slate-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getBarColor(percentage)}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
                {percentage > 100 && (
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2">
                    <div className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                      Over!
                    </div>
                  </div>
                )}
              </div>

              {/* Visual Budget Breakdown */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Spent</p>
                  <p className="font-semibold text-slate-900 dark:text-white">${budget.spent.toFixed(2)}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                    {remaining >= 0 ? 'Remaining' : 'Over By'}
                  </p>
                  <p className={`font-semibold ${remaining >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    ${Math.abs(remaining).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Budget Summary */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Budget Summary</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <p className="text-sm text-green-700 dark:text-green-400 mb-1">On Track</p>
            <p className="text-2xl font-semibold text-green-900 dark:text-green-100">
              {budgets.filter(b => (b.spent / b.limit) * 100 < 80).length}
            </p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">categories</p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
            <p className="text-sm text-amber-700 dark:text-amber-400 mb-1">Approaching Limit</p>
            <p className="text-2xl font-semibold text-amber-900 dark:text-amber-100">
              {budgets.filter(b => {
                const pct = (b.spent / b.limit) * 100;
                return pct >= 80 && pct < 100;
              }).length}
            </p>
            <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">categories</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
            <p className="text-sm text-red-700 dark:text-red-400 mb-1">Over Budget</p>
            <p className="text-2xl font-semibold text-red-900 dark:text-red-100">
              {budgets.filter(b => (b.spent / b.limit) * 100 >= 100).length}
            </p>
            <p className="text-xs text-red-600 dark:text-red-400 mt-1">categories</p>
          </div>
        </div>
      </div>
    </div>
  );
}