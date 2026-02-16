import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";
import { motion } from "framer-motion";

const BudgetForecast: React.FC = () => {
  const { transactions, budget, selectedMonth } = useStore();

  // Memoize "today" and "currentDay" so they don't change every render
  const { today, currentDay } = useMemo(() => {
    const d = new Date();
    return { today: d, currentDay: d.getDate() };
  }, []);

  // Total spent so far this month
  const spentThisMonth = useMemo(() => {
    return transactions
      .filter((t) => t.type === "expense" && t.date.startsWith(selectedMonth))
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions, selectedMonth]);

  // Forecast assuming daily spending rate continues
  const forecastedSpent = useMemo(() => {
    const daysInMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0
    ).getDate();
    const dailyRate = spentThisMonth / currentDay;
    return dailyRate * daysInMonth;
  }, [spentThisMonth, currentDay, today]);

  const overBudget = forecastedSpent > budget;

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="rounded-2xl p-5 bg-white dark:bg-gray-800 shadow-sm space-y-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Spending Forecast
        </h2>

        <div className="flex justify-between">
          <span className="text-gray-500 dark:text-gray-400">
            Forecasted Spending
          </span>
          <span
            className={`font-semibold ${
              overBudget ? "text-red-500" : "text-gray-900 dark:text-gray-100"
            }`}
          >
            {formatCurrency(forecastedSpent)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500 dark:text-gray-400 ">
            Monthly Budget Limit
          </span>
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {formatCurrency(budget)}
          </span>
        </div>

        {overBudget && (
          <p className="text-sm text-red-500">
            ⚠ You are likely to exceed your budget this month!
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default BudgetForecast;
