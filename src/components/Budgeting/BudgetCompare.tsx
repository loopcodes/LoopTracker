// src/components/Budget/BudgetComparison.tsx
import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";

const BudgetComparison: React.FC = () => {
  const { transactions, selectedMonth } = useStore();

  const today = new Date();

  // Get previous month in "YYYY-MM" format
  const prevMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1)
    .toISOString()
    .slice(0, 7);

  // Spending for selected month
  const currentSpent = useMemo(() => {
    return transactions
      .filter(
        (t) => t.type === "expense" && t.date.startsWith(selectedMonth)
      )
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions, selectedMonth]);

  // Spending for previous month
  const prevSpent = useMemo(() => {
    return transactions
      .filter((t) => t.type === "expense" && t.date.startsWith(prevMonth))
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions, prevMonth]);

  const diff = currentSpent - prevSpent;
  const diffText = diff > 0 ? "↑ More spent" : diff < 0 ? "↓ Less spent" : "- No change";
  const diffColor = diff > 0 ? "text-red-500" : diff < 0 ? "text-green-500" : "text-gray-500";

  return (
    <div className="rounded-2xl p-5 bg-white dark:bg-gray-800 shadow-sm  space-y-4">
      <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
        Monthly Comparison
      </h2>

      <div className="flex justify-between">
        <span className="text-gray-500 dark:text-gray-400">Current Month Spent</span>
        <span className="font-semibold text-gray-900 dark:text-gray-100">
          {formatCurrency(currentSpent)}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="text-gray-500 dark:text-gray-400">Previous Month Spent</span>
        <span className="font-semibold text-gray-900 dark:text-gray-100">
          {formatCurrency(prevSpent)}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="text-gray-500 dark:text-gray-400">Difference</span>
        <span className={`font-semibold ${diffColor}`}>{diffText}</span>
      </div>
    </div>
  );
};

export default BudgetComparison;
