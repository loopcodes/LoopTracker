import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";

const SavingsOverview: React.FC = () => {
  // Get transactions from the store
  const { transactions, savingsGoals } = useStore();

  // Filter savings transactions
  const savingsTransactions = useMemo(
    () => transactions.filter((t) => t.type === "savings"),
    [transactions],
  );

  // Total saved
  const totalSaved = useMemo(
    () => savingsTransactions.reduce((sum, t) => sum + t.amount, 0),
    [savingsTransactions],
  );

  // Total saved this month
  const currentMonth = new Date().toISOString().slice(0, 7);
  const savedThisMonth = useMemo(
    () =>
      savingsTransactions
        .filter((t) => t.date.startsWith(currentMonth))
        .reduce((sum, t) => sum + t.amount, 0),
    [savingsTransactions, currentMonth],
  );

  return (
    <div
      className="
      flex gap-4 overflow-x-auto snap-x snap-mandatory
      sm:grid sm:grid-cols-3 sm:overflow-visible
      mb-4
    "
    >
      <div
        className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm
        shrink-0 w-[85%] snap-start
        sm:w-auto"
      >
        <p className="text-gray-500 dark:text-gray-400 text-sm">Total Saved</p>
        <p className="text-2xl font-semibold mt-2">
          {formatCurrency(totalSaved)}
        </p>
      </div>

      <div
        className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm
        shrink-0 w-[50%] snap-start
        sm:w-auto"
      >
        <p className="text-gray-500 dark:text-gray-400 text-sm">Active Goals</p>
        <p className="text-2xl font-semibold mt-2">{savingsGoals.length}</p>
      </div>

      <div
        className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm
        shrink-0 w-[85%] snap-start
        sm:w-auto"
      >
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Saved This Month
        </p>
        <p className="text-2xl font-semibold mt-2">
          {formatCurrency(savedThisMonth)}
        </p>
      </div>
    </div>
  );
};

export default SavingsOverview;
