import React, { useMemo } from "react";
import type { Transaction, TransactionType } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";

interface TransactionSummaryProps {
  transactions: Transaction[];
  filters?: {
    type: "all" | TransactionType;
    category: string;
  };
}

const TransactionSummary: React.FC<TransactionSummaryProps> = ({
  transactions,
  filters = { type: "all", category: "all" },
}) => {
  /* Most active category & count */
  const { mostActiveCategory, mostActiveCategoryCount } = useMemo(() => {
    if (!transactions.length)
      return { mostActiveCategory: "N/A", mostActiveCategoryCount: 0 };

    const counts: Record<string, number> = {};
    transactions.forEach((t) => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });

    const category = Object.keys(counts).reduce((a, b) =>
      counts[a] > counts[b] ? a : b
    );

    return { mostActiveCategory: category, mostActiveCategoryCount: counts[category] };
  }, [transactions]);

  /* Most frequent type & count */
  const { mostFrequentType, mostFrequentTypeCount } = useMemo(() => {
    if (!transactions.length)
      return { mostFrequentType: "N/A", mostFrequentTypeCount: 0 };

    const counts: Record<TransactionType, number> = { income: 0, expense: 0, savings: 0 };
    transactions.forEach((t) => counts[t.type]++);

    const type = (Object.keys(counts) as TransactionType[]).reduce((a, b) =>
      counts[a] > counts[b] ? a : b
    );

    return { mostFrequentType: type, mostFrequentTypeCount: counts[type] };
  }, [transactions]);

  /* Average transaction & label */
  const { averageAmount, label } = useMemo(() => {
    if (!transactions.length) return { averageAmount: 0, label: "N/A" };

    let filteredTransactions: Transaction[] = [];
    let labelText = "";

    if (filters.category !== "all") {
      filteredTransactions = transactions.filter((t) => t.category === filters.category);
      labelText = filters.category;
    } else if (filters.type !== "all") {
      filteredTransactions = transactions.filter((t) => t.type === filters.type);
      labelText = filters.type;
    } else {
      filteredTransactions = transactions;
      labelText = "all transactions";
    }

    const sum = filteredTransactions.reduce((acc, t) => acc + t.amount, 0);
    return { averageAmount: sum / filteredTransactions.length, label: labelText };
  }, [transactions, filters]);

  return (
  <div
    className="
      flex gap-4 overflow-x-auto snap-x snap-mandatory
      sm:grid sm:grid-cols-3 sm:overflow-visible
      mb-4
    "
  >
    {/* Average Transaction */}
    <div
      className="
        bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm
        shrink-0 w-[85%] snap-start
        sm:w-auto
      "
    >
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Average Transaction
      </p>
      <p className="mt-2 text-2xl font-semibold">
        {formatCurrency(averageAmount)}
      </p>
      <p className="text-xs text-gray-400 mt-1">for {label}</p>
    </div>

    {/* Most Active Category */}
    <div
      className="
        bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm
        shrink-0 w-[85%] snap-start
        sm:w-auto
      "
    >
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Most Active Category
      </p>
      <p className="mt-2 text-2xl font-semibold">
        {mostActiveCategory}
      </p>
      <p className="text-xs text-gray-400 mt-1">
        {mostActiveCategoryCount} transaction
        {mostActiveCategoryCount !== 1 ? "s" : ""}
      </p>
    </div>

    {/* Most Frequent Type */}
    <div
      className="
        bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm
        shrink-0 w-[85%] snap-start
        sm:w-auto
      "
    >
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Most Frequent Type
      </p>
      <p className="mt-2 text-2xl font-semibold capitalize">
        {mostFrequentType}
      </p>
      <p className="text-xs text-gray-400 mt-1">
        {mostFrequentTypeCount} transaction
        {mostFrequentTypeCount !== 1 ? "s" : ""}
      </p>
    </div>
  </div>

  );
};

export default TransactionSummary;
