import React from "react";
import { useStore } from "../store/useStore";
import { formatCurrency } from "../utils/currencyHelpers";
import { MdSavings } from "react-icons/md";
import { GiReceiveMoney, GiPayMoney } from "react-icons/gi";
import { IoWallet } from "react-icons/io5";

const DashboardSummary: React.FC = () => {
  const { transactions } = useStore();

  // Compute totals
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSavings = transactions
    .filter((t) => t.type === "savings")
    .reduce((sum, t) => sum + t.amount, 0);

  const currentBalance = totalIncome - totalExpenses - totalSavings;

  return (
    <div
      className="
        flex gap-4 overflow-x-auto snap-x snap-mandatory
        sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible
      "
      style={{ WebkitOverflowScrolling: "touch" }} // smooth iOS scroll
    >
      {/* Current Balance */}
      <div className="shrink-0 w-[85%] snap-start p-5 rounded-2xl shadow-sm flex justify-between items-center bg-linear-to-br from-blue-100 to-indigo-100 dark:from-blue-700 dark:to-indigo-700 sm:w-auto">
        <div>
          <p className="text-sm text-blue-600 dark:text-blue-200">Current Balance</p>
          <p className="mt-2 text-2xl font-semibold truncate">{formatCurrency(currentBalance)}</p>
        </div>
        <IoWallet className="text-3xl opacity-80" />
      </div>

      {/* Total Income */}
      <div className="shrink-0 w-[85%] snap-start p-5 rounded-2xl shadow-sm flex justify-between items-center bg-linear-to-br from-green-100 to-indigo-100 dark:from-green-700 dark:to-indigo-700 sm:w-auto">
        <div>
          <p className="text-sm text-green-600 dark:text-green-200">Total Income</p>
          <p className="mt-2 text-2xl font-semibold truncate">{formatCurrency(totalIncome)}</p>
        </div>
        <GiReceiveMoney className="text-3xl opacity-80" />
      </div>

      {/* Total Expenses */}
      <div className="shrink-0 w-[85%] snap-start p-5 rounded-2xl shadow-sm flex justify-between items-center bg-linear-to-br from-red-100 to-indigo-100 dark:from-red-700 dark:to-indigo-700 sm:w-auto">
        <div>
          <p className="text-sm text-red-600 dark:text-red-200">Total Expenses</p>
          <p className="mt-2 text-2xl font-semibold truncate">{formatCurrency(totalExpenses)}</p>
        </div>
        <GiPayMoney className="text-3xl opacity-80" />
      </div>

      {/* Total Savings */}
      <div className="shrink-0 w-[85%] snap-start p-5 rounded-2xl shadow-sm flex justify-between items-center bg-linear-to-br from-purple-100 to-indigo-100 dark:from-purple-700 dark:to-indigo-700 sm:w-auto">
        <div>
          <p className="text-sm text-purple-600 dark:text-purple-200">Total Savings</p>
          <p className="mt-2 text-2xl font-semibold truncate">{formatCurrency(totalSavings)}</p>
        </div>
        <MdSavings className="text-3xl opacity-80" />
      </div>
    </div>
  );
};

export default DashboardSummary;
