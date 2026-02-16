import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { motion } from "framer-motion";

const SavingsCard: React.FC = () => {
  const { savingsGoals, transactions } = useStore();

  const topGoal = useMemo(() => {
    if (!savingsGoals.length) return null;

    const goalsWithProgress = savingsGoals.map((goal) => {
      const saved = transactions
        .filter(
          (t) =>
            t.type === "savings" &&
            (!goal.category || t.subcategory === goal.category)
        )
        .reduce((sum, t) => sum + t.amount, 0);

      const percent =
        goal.target > 0 ? Math.min((saved / goal.target) * 100, 100) : 0;

      return {
        ...goal,
        saved,
        percent,
      };
    });

    return goalsWithProgress.reduce((a, b) => (a.percent > b.percent ? a : b));
  }, [savingsGoals, transactions]);

  if (!topGoal) {
    return (
      <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 shadow-sm">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          No savings goals yet
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex p-4 sm:p-5 rounded-2xl justify-between items-center bg-white dark:bg-gray-800 shadow-md">
        {/* Text */}
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Top Savings Goal
          </h3>
          <p className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">
            {topGoal.name}
          </p>
        </div>

        {/* Percentage */}
        <span className="flex text-2xl sm:text-3xl font-bold items-center text-purple-600 dark:text-purple-300">
          {Math.round(topGoal.percent)}%
        </span>
      </div>
    </motion.div>
  );
};

export default SavingsCard;
