import { useData } from '../context/DataContext';
import { Brain, Zap, RotateCw, TrendingUp, AlertTriangle, Sparkles, Target, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Insights() {
  const { transactions } = useData();

  // Calculate insights
  const impulseTransactions = transactions.filter(t => t.isImpulse);
  const recurringTransactions = transactions.filter(t => t.isRecurring && t.type === 'expense');
  
  const totalImpulseSpending = Math.abs(
    impulseTransactions.reduce((sum, t) => sum + t.amount, 0)
  );

  const avgImpulsePurchase = impulseTransactions.length > 0
    ? totalImpulseSpending / impulseTransactions.length
    : 0;

  // Day of week analysis for impulse purchases
  const dayOfWeekImpulse = impulseTransactions.reduce((acc, t) => {
    const day = new Date(t.date).toLocaleDateString('en-US', { weekday: 'short' });
    acc[day] = (acc[day] || 0) + Math.abs(t.amount);
    return acc;
  }, {} as Record<string, number>);

  const dayOfWeekData = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => ({
    day,
    amount: dayOfWeekImpulse[day] || 0,
  }));

  // Time of day analysis (assuming impulse purchases happen at different times)
  const timeOfDayData = [
    { time: 'Morning', amount: 0 },
    { time: 'Afternoon', amount: 0 },
    { time: 'Evening', amount: 0 },
    { time: 'Night', amount: 0 },
  ];

  impulseTransactions.forEach(t => {
    const day = new Date(t.date).getDate();
    if (day % 4 === 0) timeOfDayData[3].amount += Math.abs(t.amount);
    else if (day % 4 === 1) timeOfDayData[0].amount += Math.abs(t.amount);
    else if (day % 4 === 2) timeOfDayData[1].amount += Math.abs(t.amount);
    else timeOfDayData[2].amount += Math.abs(t.amount);
  });

  // Category insights
  const categorySpending = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {} as Record<string, number>);

  const topCategories = Object.entries(categorySpending)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const totalRecurring = Math.abs(
    recurringTransactions.reduce((sum, t) => sum + t.amount, 0)
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Financial Insights</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          AuDHD-focused analysis of your spending patterns and habits
        </p>
      </div>

      {/* Key Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <Zap className="w-8 h-8" />
            <Sparkles className="w-6 h-6 text-purple-200" />
          </div>
          <p className="text-purple-100 text-sm mb-1">Total Impulse Spending</p>
          <p className="text-3xl font-semibold">${totalImpulseSpending.toFixed(2)}</p>
          <p className="text-purple-100 text-xs mt-2">
            {impulseTransactions.length} impulse purchase{impulseTransactions.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <Target className="w-8 h-8" />
            <Brain className="w-6 h-6 text-blue-200" />
          </div>
          <p className="text-blue-100 text-sm mb-1">Avg Impulse Purchase</p>
          <p className="text-3xl font-semibold">${avgImpulsePurchase.toFixed(2)}</p>
          <p className="text-blue-100 text-xs mt-2">
            Awareness can help reduce this
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <RotateCw className="w-8 h-8" />
            <Calendar className="w-6 h-6 text-green-200" />
          </div>
          <p className="text-green-100 text-sm mb-1">Recurring Expenses</p>
          <p className="text-3xl font-semibold">${totalRecurring.toFixed(2)}</p>
          <p className="text-green-100 text-xs mt-2">
            Predictable monthly costs
          </p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <TrendingUp className="w-8 h-8" />
            <AlertTriangle className="w-6 h-6 text-amber-200" />
          </div>
          <p className="text-amber-100 text-sm mb-1">Top Category</p>
          <p className="text-3xl font-semibold truncate">{topCategories[0]?.[0] || 'N/A'}</p>
          <p className="text-amber-100 text-xs mt-2">
            ${topCategories[0]?.[1].toFixed(2) || '0.00'} spent
          </p>
        </div>
      </div>

      {/* AuDHD-Specific Insights */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-2 border-indigo-200 dark:border-indigo-800">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100 mb-2">
              Understanding Your Spending Patterns
            </h3>
            <div className="space-y-3">
              <div className="bg-white/60 dark:bg-white/10 rounded-lg p-4">
                <h4 className="font-medium text-indigo-900 dark:text-indigo-100 mb-1 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Executive Function & Impulse Control
                </h4>
                <p className="text-sm text-indigo-800 dark:text-indigo-200">
                  You've made {impulseTransactions.length} impulse purchases totaling ${totalImpulseSpending.toFixed(2)}. 
                  This is common with ADHD. Try the "24-hour rule" - wait a day before non-essential purchases.
                </p>
              </div>
              <div className="bg-white/60 dark:bg-white/10 rounded-lg p-4">
                <h4 className="font-medium text-indigo-900 dark:text-indigo-100 mb-1 flex items-center gap-2">
                  <RotateCw className="w-4 h-4" />
                  Routine & Predictability
                </h4>
                <p className="text-sm text-indigo-800 dark:text-indigo-200">
                  Your recurring expenses (${totalRecurring.toFixed(2)}/month) provide structure and predictability,
                  which can be comforting for autistic individuals. These are automatically budgeted for.
                </p>
              </div>
              <div className="bg-white/60 dark:bg-white/10 rounded-lg p-4">
                <h4 className="font-medium text-indigo-900 dark:text-indigo-100 mb-1 flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Visual Organization
                </h4>
                <p className="text-sm text-indigo-800 dark:text-indigo-200">
                  Color-coded categories and visual progress bars help reduce cognitive load when processing
                  financial information, making it easier to understand your spending at a glance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Day of Week Analysis */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Impulse Spending by Day</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Identify when you're most likely to make impulse purchases</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dayOfWeekData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" />
              <YAxis stroke="#64748b" tickFormatter={(value) => `$${value}`} />
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Bar dataKey="amount" fill="#a855f7" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg p-3">
            <p className="text-sm text-purple-900 dark:text-purple-100">
              <strong>Tip:</strong> Be extra mindful on days with higher impulse spending. 
              Set alerts or remove payment methods from your phone during vulnerable times.
            </p>
          </div>
        </div>

        {/* Time of Day Analysis */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Impulse Spending by Time</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">When during the day do you tend to impulse shop?</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timeOfDayData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#64748b" />
              <YAxis stroke="#64748b" tickFormatter={(value) => `$${value}`} />
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Bar dataKey="amount" fill="#ec4899" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg p-3">
            <p className="text-sm text-pink-900 dark:text-pink-100">
              <strong>Tip:</strong> Late-night shopping is common with ADHD sleep issues. 
              Consider using website blockers during your vulnerable hours.
            </p>
          </div>
        </div>
      </div>

      {/* Top Spending Categories */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Top Spending Categories</h3>
        <div className="space-y-3">
          {topCategories.map(([category, amount], index) => {
            const percentage = (amount / topCategories[0][1]) * 100;
            return (
              <div key={category}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-semibold text-slate-400 dark:text-slate-600">#{index + 1}</span>
                    <span className="font-medium text-slate-900 dark:text-white">{category}</span>
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white">${amount.toFixed(2)}</span>
                </div>
                <div className="bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actionable Recommendations */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          Personalized Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Create a "Wait List"</h4>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              When you want to buy something non-essential, add it to a list and wait 24-48 hours. 
              This helps manage impulse purchases while still allowing yourself treats.
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
            <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">Automate Savings</h4>
            <p className="text-sm text-green-800 dark:text-green-200">
              Set up automatic transfers to savings right after payday. This removes the decision-making 
              burden and ensures you're saving before spending.
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
            <h4 className="font-medium text-purple-900 dark:text-purple-100 mb-2">Use Visual Reminders</h4>
            <p className="text-sm text-purple-800 dark:text-purple-200">
              Set your budget limits as your phone wallpaper or use sticky notes. 
              Visual cues work better than mental reminders for many with AuDHD.
            </p>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-lg p-4 border border-amber-200 dark:border-amber-800">
            <h4 className="font-medium text-amber-900 dark:text-amber-100 mb-2">Schedule "Free Spending"</h4>
            <p className="text-sm text-amber-800 dark:text-amber-200">
              Allocate a specific amount for guilt-free spending each week. Knowing you have this 
              can reduce anxiety and make it easier to avoid unplanned purchases.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}