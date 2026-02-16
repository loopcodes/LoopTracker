import React from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";
import { motion } from "framer-motion";

const BudgetBar: React.FC = () => {
  const { transactions, selectedMonth, budget } = useStore();

  const totalExpense = transactions
    .filter((t) => t.type === "expense" && t.date.startsWith(selectedMonth))
    .reduce((acc, t) => acc + t.amount, 0);

  const remaining = budget - totalExpense;
  const rawProgress = (totalExpense / budget) * 100;
  const progress = Math.min(rawProgress, 100);

  const exceeded = remaining < 0;

  const barColor =
    progress < 70
      ? "bg-linear-to-br from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700"
      : progress < 100
      ? "bg-linear-to-br from-yellow-600 to-indigo-600 dark:from-yellow-700 dark:to-indigo-700"
      : "bg-linear-to-br from-red-600 to-indigo-600 dark:from-red-700 dark:to-indigo-700";

  return (
    <motion.div
      initial={{ opacity: 0, y: 90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
    >
      <div className="p-4 sm:p-5 rounded-2xl shadow-sm bg-white dark:bg-gray-800/80 backdrop-blur-sm">
        {/* Title */}
        <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 text-sm sm:text-base">
          Monthly Budget
        </h2>

        {/* Progress Bar */}
        <div className="relative w-full mt-4 h-4 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div
            className={`
              ${barColor} h-full transition-all duration-700 ease-out
              ${exceeded ? "animate-pulse" : ""}
            `}
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Spent & Remaining */}
        <div className="mt-4 flex justify-between items-center">
          {/* Spent */}
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Spent</p>
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {formatCurrency(totalExpense)}
            </p>
          </div>

          {/* Remaining */}
          <div className="text-right">
            <p className="text-xs text-gray-500 dark:text-gray-400">Remaining</p>
            <p
              className={`text-sm font-semibold ${
                exceeded ? "text-red-500" : "text-gray-900 dark:text-gray-100"
              }`}
            >
              {formatCurrency(remaining)}
            </p>
          </div>
        </div>

        {/* Warning */}
        {exceeded && (
          <p className="mt-2 text-sm text-red-500 text-left">
            ⚠ You’ve exceeded your monthly budget
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default BudgetBar;
