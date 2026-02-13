import { useData } from "../context/DataContext";
import {
  Filter,
  X,
  Search,
  Calendar,
  DollarSign,
  Zap,
  RotateCw,
} from "lucide-react";
import { useState } from "react";
import { categories, categoryColors } from "../data/mockData";

export default function Transactions() {
  const {
    filters,
    setFilters,
    resetFilters,
    getFilteredTransactions,
  } = useData();
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = getFilteredTransactions().filter(
    (t) =>
      t.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
  );

  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    setFilters({ ...filters, categories: newCategories });
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.dateRange !== null ||
    filters.minAmount !== null ||
    filters.maxAmount !== null ||
    filters.type !== "all" ||
    filters.showImpulseOnly ||
    filters.showRecurringOnly;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Transactions
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {filteredTransactions.length} transaction
            {filteredTransactions.length !== 1 ? "s" : ""} found
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <X className="w-4 h-4" />
              <span className="text-sm">Clear Filters</span>
            </button>
          )}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              showFilters || hasActiveFilters
                ? "bg-blue-600 text-white"
                : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
            }`}
          >
            <Filter className="w-4 h-4" />
            <span className="text-sm">Filters</span>
            {hasActiveFilters && (
              <span className="bg-white text-blue-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                {[
                  filters.categories.length,
                  filters.type !== "all" ? 1 : 0,
                  filters.showImpulseOnly ? 1 : 0,
                  filters.showRecurringOnly ? 1 : 0,
                ].reduce((a, b) => a + b, 0)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
        <input
          type="text"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 space-y-6">
          {/* Category Filters */}
          <div>
            <h3 className="font-medium text-slate-900 dark:text-white mb-3">
              Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories
                .filter(
                  (c) => c !== "Income" && c !== "Savings",
                )
                .map((category) => (
                  <button
                    key={category}
                    onClick={() => toggleCategory(category)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      filters.categories.includes(category)
                        ? "text-white shadow-sm"
                        : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                    }`}
                    style={{
                      backgroundColor:
                        filters.categories.includes(category)
                          ? categoryColors[category]
                          : undefined,
                    }}
                  >
                    {category}
                  </button>
                ))}
            </div>
          </div>

          {/* Type Filter */}
          <div>
            <h3 className="font-medium text-slate-900 dark:text-white mb-3">
              Transaction Type
            </h3>
            <div className="flex gap-2">
              {(["all", "income", "expense"] as const).map(
                (type) => (
                  <button
                    key={type}
                    onClick={() =>
                      setFilters({ ...filters, type })
                    }
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      filters.type === type
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                    }`}
                  >
                    {type.charAt(0).toUpperCase() +
                      type.slice(1)}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Special Filters */}
          <div>
            <h3 className="font-medium text-slate-900 dark:text-white mb-3">
              Special Filters
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() =>
                  setFilters({
                    ...filters,
                    showImpulseOnly: !filters.showImpulseOnly,
                  })
                }
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filters.showImpulseOnly
                    ? "bg-purple-600 text-white"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                }`}
              >
                <Zap className="w-4 h-4" />
                Impulse Purchases Only
              </button>
              <button
                onClick={() =>
                  setFilters({
                    ...filters,
                    showRecurringOnly:
                      !filters.showRecurringOnly,
                  })
                }
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filters.showRecurringOnly
                    ? "bg-green-600 text-white"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                }`}
              >
                <RotateCw className="w-4 h-4" />
                Recurring Only
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transactions List */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="divide-y divide-slate-200 dark:divide-slate-700">
          {filteredTransactions.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-400 dark:text-slate-500" />
              </div>
              <h3 className="font-medium text-slate-900 dark:text-white mb-1">
                No transactions found
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Try adjusting your filters or search term
              </p>
            </div>
          ) : (
            filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: `${categoryColors[transaction.category]}20`,
                      }}
                    >
                      {transaction.type === "income" ? (
                        <DollarSign
                          className="w-6 h-6"
                          style={{
                            color:
                              categoryColors[
                                transaction.category
                              ],
                          }}
                        />
                      ) : (
                        <span
                          className="text-xl"
                          style={{
                            color:
                              categoryColors[
                                transaction.category
                              ],
                          }}
                        >
                          {transaction.category === "Groceries"
                            ? "🛒"
                            : transaction.category ===
                                "Restaurants"
                              ? "🍽️"
                              : transaction.category ===
                                  "Transportation"
                                ? "🚗"
                                : transaction.category ===
                                    "Entertainment"
                                  ? "🎬"
                                  : transaction.category ===
                                      "Shopping"
                                    ? "🛍️"
                                    : transaction.category ===
                                        "Healthcare"
                                      ? "⚕️"
                                      : transaction.category ===
                                          "Utilities"
                                        ? "💡"
                                        : transaction.category ===
                                            "Housing"
                                          ? "🏠"
                                          : transaction.category ===
                                              "Subscriptions"
                                            ? "📱"
                                            : "💰"}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-slate-900 dark:text-white truncate">
                          {transaction.description}
                        </p>
                        {transaction.isImpulse && (
                          <span className="flex items-center gap-1 px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-medium rounded-full flex-shrink-0">
                            <Zap className="w-3 h-3" />
                            Impulse
                          </span>
                        )}
                        {transaction.isRecurring && (
                          <span className="flex items-center gap-1 px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium rounded-full flex-shrink-0">
                            <RotateCw className="w-3 h-3" />
                            Recurring
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(
                            transaction.date,
                          ).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-full font-medium"
                          style={{
                            backgroundColor: `${categoryColors[transaction.category]}20`,
                            color:
                              categoryColors[
                                transaction.category
                              ],
                          }}
                        >
                          {transaction.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p
                      className={`text-lg font-semibold ${
                        transaction.type === "income"
                          ? "text-green-600 dark:text-green-400"
                          : "text-slate-900 dark:text-white"
                      }`}
                    >
                      {transaction.type === "income"
                        ? "+"
                        : "-"}
                      ${Math.abs(transaction.amount).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}