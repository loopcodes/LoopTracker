import React from "react";
import { useStore, type Transaction } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";
import { motion } from "framer-motion";

const RecentTransactions: React.FC = () => {
  const { transactions } = useStore();

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="p-4 rounded-2xl shadow-sm bg-white dark:bg-gray-800 overflow-x-auto">
        <h2 className="font-bold mb-2 ">Recent Transactions</h2>

        {recentTransactions.length ? (
          <ul className="divide-y divide-gray-200 dark:divide-gray-700 min-w-[300px]">
            {recentTransactions.map((t: Transaction) => (
              <li
                key={t.id}
                className="flex justify-between items-center py-2 gap-2 sm:gap-4"
              >
                {/* Category and Subcategory */}
                <div className="flex flex-col gap-1 min-w-0">
                  <p className="text-[15px] font-medium truncate">{t.category}</p>
                  {t.subcategory && (
                    <p className="text-sm text-gray-400 dark:text-gray-500 truncate">
                      {t.subcategory}
                    </p>
                  )}
                </div>

                {/* Amount */}
                <div className="shrink-0">
                  <p
                    className={`font-medium text-sm ${
                      t.type === "income" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {formatCurrency(t.amount)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">No transactions yet</p>
        )}
      </div>
    </motion.div>
  );
};

export default RecentTransactions;
