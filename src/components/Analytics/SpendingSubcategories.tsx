import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";
import { motion } from "framer-motion";

const SpendingSubcategories: React.FC = () => {
  const { transactions } = useStore();

  // Calculate top 3 spending subcategories
  const topSubcategories = useMemo(() => {
    const map: Record<string, number> = {};

    transactions
      .filter((t) => t.type === "expense" && t.subcategory)
      .forEach((t) => {
        map[t.subcategory!] = (map[t.subcategory!] || 0) + t.amount;
      });

    return Object.entries(map)
      .map(([subcategory, amount]) => ({ subcategory, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 3);
  }, [transactions]);

  if (!topSubcategories.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full rounded-2xl p-5 bg-white dark:bg-gray-800 shadow-sm "
    >

<div>
      <h2 className="font-bold text-gray-900 dark:text-gray-100 mb-6">
        Top Spending Subcategories
      </h2>

      {topSubcategories.map((item) => (
        <div
          key={item.subcategory}
          className="flex text-sm justify-between mb-3 text-gray-700 dark:text-gray-300"
        >
          <p>{item.subcategory}</p>
          <p className="text-sm font-semibold text-black dark:text-white">
            {formatCurrency(item.amount)}
          </p>
        </div>
      ))}
    </div>

    </motion.div>

    
  );
};

export default SpendingSubcategories;
