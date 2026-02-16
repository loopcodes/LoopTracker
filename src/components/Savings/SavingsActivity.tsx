import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";
import { formatDate } from "../../utils/dateHelpers"
import { motion } from "framer-motion";

const SavingsActivity: React.FC = () => {
  const { transactions } = useStore();

  const savings = useMemo(
    () => transactions.filter((t) => t.type === "savings"),
    [transactions]
  );

  if (!savings.length) {
    return (
      <p className="mt-6 text-sm text-gray-400">No savings activity yet.</p>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm">
        <h2 className="font-bold mb-4">Savings Activity</h2>

        {/* Scrollable list (same pattern as transactions) */}
        <div className="max-h-[190px] overflow-y-auto pr-2 space-y-4">
          {savings.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-3 last:border-b-0"
            >
              <div>
                <p className="text-sm font-semibold">
                  {t.subcategory || "Savings"}
                </p>
                <p className="text-xs text-gray-400">{formatDate(t.date)}</p>
              </div>

              <p className="font-semibold text-sm">
                +{formatCurrency(t.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SavingsActivity;
