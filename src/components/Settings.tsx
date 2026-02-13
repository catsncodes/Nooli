import { useData } from '../context/DataContext';
import { Bell, Eye, Brain, Palette, Shield, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export default function Settings() {
  const { impulseSpendingAlert, setImpulseSpendingAlert } = useData();
  const [budgetAlerts, setBudgetAlerts] = useState(true);
  const [recurringReminders, setRecurringReminders] = useState(true);
  const [highContrastMode, setHighContrastMode] = useState(false);
  const [reducedAnimations, setReducedAnimations] = useState(false);
  const [dailyDigest, setDailyDigest] = useState(false);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Settings</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Customize your Nooli experience
        </p>
      </div>

      {/* AuDHD-Specific Settings */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">AuDHD Support Features</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Tools designed for neurodivergent money management</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start justify-between py-4 border-b border-slate-100 dark:border-slate-700">
            <div className="flex-1">
              <h4 className="font-medium text-slate-900 dark:text-white mb-1">Impulse Spending Alerts</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Get notified when impulse purchases exceed your threshold. Helps build awareness of spending patterns.
              </p>
            </div>
            <button
              onClick={() => setImpulseSpendingAlert(!impulseSpendingAlert)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 flex-shrink-0 ml-4 ${
                impulseSpendingAlert ? 'bg-purple-600' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  impulseSpendingAlert ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-start justify-between py-4 border-b border-slate-100 dark:border-slate-700">
            <div className="flex-1">
              <h4 className="font-medium text-slate-900 dark:text-white mb-1">Budget Threshold Alerts</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Receive alerts when you reach 80% of any budget category. Provides early warning to adjust spending.
              </p>
            </div>
            <button
              onClick={() => setBudgetAlerts(!budgetAlerts)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 flex-shrink-0 ml-4 ${
                budgetAlerts ? 'bg-purple-600' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  budgetAlerts ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-start justify-between py-4">
            <div className="flex-1">
              <h4 className="font-medium text-slate-900 dark:text-white mb-1">Recurring Expense Reminders</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Get reminders 3 days before recurring expenses are due. Helps with planning and reduces anxiety.
              </p>
            </div>
            <button
              onClick={() => setRecurringReminders(!recurringReminders)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 flex-shrink-0 ml-4 ${
                recurringReminders ? 'bg-purple-600' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  recurringReminders ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Accessibility Settings */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
            <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Accessibility</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Adjust visual and sensory settings</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start justify-between py-4 border-b border-slate-100 dark:border-slate-700">
            <div className="flex-1">
              <h4 className="font-medium text-slate-900 dark:text-white mb-1">High Contrast Mode</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Increase contrast for better visibility and reduced eye strain.
              </p>
            </div>
            <button
              onClick={() => setHighContrastMode(!highContrastMode)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex-shrink-0 ml-4 ${
                highContrastMode ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  highContrastMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-start justify-between py-4">
            <div className="flex-1">
              <h4 className="font-medium text-slate-900 dark:text-white mb-1">Reduced Animations</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Minimize motion and transitions. Helpful for those sensitive to visual movement.
              </p>
            </div>
            <button
              onClick={() => setReducedAnimations(!reducedAnimations)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex-shrink-0 ml-4 ${
                reducedAnimations ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  reducedAnimations ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
            <Bell className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Manage how and when you receive updates</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start justify-between py-4">
            <div className="flex-1">
              <h4 className="font-medium text-slate-900 dark:text-white mb-1">Daily Financial Digest</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Receive a summary of your spending each evening. Helps maintain daily awareness without overwhelm.
              </p>
            </div>
            <button
              onClick={() => setDailyDigest(!dailyDigest)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 flex-shrink-0 ml-4 ${
                dailyDigest ? 'bg-green-600' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  dailyDigest ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Color Customization */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center">
            <Palette className="w-5 h-5 text-pink-600 dark:text-pink-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Visual Preferences</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Customize colors and themes</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            🎨 <strong>Color Coding System:</strong> Categories use distinct colors to help you quickly identify spending patterns.
            This visual system reduces cognitive load and makes financial data more accessible.
          </p>
        </div>
      </div>

      {/* Privacy & Security */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Privacy & Data</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Your financial data stays private</p>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
          <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
            All your financial data is stored locally on your device. Nooli does not collect, 
            share, or transmit your personal financial information.
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            To connect to a real bank account, you would need to integrate with a secure banking API. 
            This demo uses sample data for illustration purposes only.
          </p>
        </div>
      </div>

      {/* Help & Support */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Help & Resources</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Learn more about managing finances with AuDHD</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button className="bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg p-4 text-left transition-colors">
            <p className="font-medium text-slate-900 dark:text-white mb-1">📚 User Guide</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Learn how to use all features</p>
          </button>
          <button className="bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg p-4 text-left transition-colors">
            <p className="font-medium text-slate-900 dark:text-white mb-1">💡 AuDHD Tips</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Financial strategies for neurodivergent individuals</p>
          </button>
          <button className="bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg p-4 text-left transition-colors">
            <p className="font-medium text-slate-900 dark:text-white mb-1">🤝 Community</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Connect with others managing finances</p>
          </button>
          <button className="bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg p-4 text-left transition-colors">
            <p className="font-medium text-slate-900 dark:text-white mb-1">📧 Support</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Get help from our team</p>
          </button>
        </div>
      </div>

      {/* About */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
        <h3 className="font-semibold mb-2">About Nooli</h3>
        <p className="text-sm text-indigo-100 mb-4">
          Nooli is designed specifically for individuals with AuDHD (Autism and ADHD) to manage 
          their finances with less stress and more understanding. We recognize the unique challenges of 
          executive dysfunction, impulse control, and the need for visual organization.
        </p>
        <p className="text-xs text-indigo-200">
          Version 1.0.0 • Built with understanding and compassion 💜
        </p>
      </div>
    </div>
  );
}