import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";
import { motion } from "framer-motion";

const MonthComparison: React.FC = () => {
  const { transactions, selectedMonth } = useStore();

  const { current, previous, diff } = useMemo(() => {
    const [year, month] = selectedMonth.split("-").map(Number);
    const prevMonth =
      month === 1
        ? `${year - 1}-12`
        : `${year}-${String(month - 1).padStart(2, "0")}`;

    const sumFor = (m: string) =>
      transactions
        .filter((t) => t.type === "expense" && t.date.startsWith(m))
        .reduce((s, t) => s + t.amount, 0);

    const current = sumFor(selectedMonth);
    const previous = sumFor(prevMonth);

    return { current, previous, diff: current - previous };
  }, [transactions, selectedMonth]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="rounded-2xl p-5 bg-white dark:bg-gray-800 shadow-sm">
        <h2 className=" font-bold text-gray-900 dark:text-gray-100 mb-4">
          Monthly Comparison
        </h2>
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              This Month
            </p>
            <p className=" font-semibold text-gray-900 dark:text-gray-100">
              {formatCurrency(current)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Last Month
            </p>
            <p className=" font-semibold text-gray-900 dark:text-gray-100">
              {formatCurrency(previous)}
            </p>
          </div>
        </div>
        <p
          className={`flex font-semibold text-2xl items-center justify-center ${
            diff > 0 ? "text-red-500" : "text-green-500"
          }`}
        >
          {diff > 0 ? "▲" : "▼"} {formatCurrency(Math.abs(diff))}
        </p>
      </div>
    </motion.div>
  );
};

export default MonthComparison;
