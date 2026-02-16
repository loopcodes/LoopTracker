import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";
import { motion } from "framer-motion";

const SpendingCategories: React.FC = () => {
  const { transactions } = useStore();
  const insights = useMemo(() => {
    const map: Record<string, number> = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return Object.entries(map)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 3);
  }, [transactions]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full rounded-2xl p-5 bg-white dark:bg-gray-800 shadow-sm "
    >
      <div>
        <h2 className="font-bold text-gray-900 dark:text-gray-100 mb-6">
          Top Spending Categories
        </h2>
        
        {insights.map((i) => (
          <div
            key={i.category}
            className="flex mb-3 text-sm justify-between text-gray-700 dark:text-gray-300 "
          >
            <p>{i.category}</p>
            <p className=" text-sm font-semibold text-black dark:text-white">
              {formatCurrency(i.amount)}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
export default SpendingCategories;
