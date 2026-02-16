import React, { useMemo, useState, useRef, useEffect } from "react";
import { useStore, type TransactionType } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";
import { formatDate } from "../../utils/dateHelpers"
import {
  filterTransactions,
  type TransactionFilters,
} from "../../utils/transactionHelpers";
import ConfirmModal from "../ui/ConfirmModal";

import { CSVLink } from "react-csv";
import { FiTrash2, FiFilter, FiChevronDown } from "react-icons/fi";
import TransactionSummary from "../Transactions/TransactionSummary";
import { motion } from "framer-motion";

type DatePreset = "today" | "last7" | "thisMonth" | "custom";

const TransactionList: React.FC = () => {
  const { transactions, deleteTransaction, selectedMonth } = useStore();

  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const [showFilters, setShowFilters] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  const [filters, setFilters] = useState<TransactionFilters>({
    type: "all",
    category: "all",
    datePreset: "all",
    fromDate: "",
    toDate: "",
    maxAmount: 0,
  });

  const TRANSACTION_TYPES: Array<"all" | TransactionType> = [
    "all",
    "income",
    "expense",
    "savings",
  ];

  const [exportConfirm, setExportConfirm] = useState(false);

  /* Close popup on outside click */
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setShowFilters(false);
      }
    };
    if (showFilters) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [showFilters]);

  /* Categories */
  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          transactions
            .filter((t) => t.type === "expense")
            .map((t) => t.category)
        )
      ),
    [transactions]
  );

  /* Max transaction amount for slider */
  const maxTransaction = useMemo(
    () =>
      transactions.length
        ? Math.max(...transactions.map((t) => t.amount))
        : 10000,
    [transactions]
  );

  /* Filtered data */
  const filtered = useMemo(
    () => filterTransactions(transactions, filters, selectedMonth),
    [transactions, filters, selectedMonth]
  );

  /* Sort: recent transactions first */
  const sortedTransactions = useMemo(() => {
    return [...filtered].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [filtered]);

  /* CSV */
  const csvData = filtered.map((t) => ({
    Date: formatDate(t.date),
    Type: t.type,
    Category: t.category,
    Subcategory: t.subcategory || "",
    Amount: t.amount,
  }));

  /* Active filter count */
  const activeFilterCount =
    (filters.type !== "all" ? 1 : 0) +
    (filters.category !== "all" ? 1 : 0) +
    (filters.datePreset !== "all" ? 1 : 0) +
    (filters.datePreset === "custom" && (filters.fromDate || filters.toDate)
      ? 1
      : 0) +
    (filters.maxAmount > 0 ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  const typeBadge = (type: string) => {
    if (type === "income")
      return "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300";
    if (type === "savings")
      return "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300";
    return "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300";
  };

    if (!sortedTransactions.length) {
    return (
      <p className="mt-6 text-sm justify-center flex text-gray-400">Add a transaction to begin.</p>
    );
  }

  return (
    <div>
      <TransactionSummary
        transactions={filtered}
        filters={{ type: filters.type, category: filters.category }}
      />
      <motion.div
        initial={{ opacity: 0, y: 90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-5 ">
          {/* Header */}
          <div className="flex items-center justify-between mb-4 relative">
            <h2 className="text-lg font-semibold">Transactions</h2>

            <div className="flex   gap-2 sm:gap-3 relative" ref={filterRef}>
              <button
                onClick={() => setExportConfirm(true)}
                className="px-4 py-2 text-sm border dark:border-none rounded-xl bg-black text-white hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:text-white transition duration-300"
              >
                Export
              </button>

              {/* Filter button */}
              <button
                onClick={() => setShowFilters((p) => !p)}
                className={`relative flex items-center gap-2 px-3 py-2 rounded-xl border transition ${
                  showFilters
                    ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <FiFilter />
                <FiChevronDown
                  className={`transition-transform duration-300 ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
                {hasActiveFilters && (
                  <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] text-[11px] flex items-center justify-center rounded-full bg-red-500 text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* 🔥 POPUP FILTER PANEL */}
              <div
                className={`absolute sm:right-0 right-0 sm:left-auto top-12 z-50
    w-[250px] sm:w-[350px]
    origin-top sm:origin-top-right
    transition-all duration-300
    ${
      showFilters
        ? "scale-100 opacity-100 translate-y-0"
        : "scale-95 opacity-0 pointer-events-none -translate-y-2"
    }
  `}
              >
                <div className="p-5 rounded-xl border shadow-xl bg-white dark:bg-gray-800 space-y-5">
                  {/* Category */}
                  <div className="relative">
                    <label className="text-xs text-gray-400 mb-1 block">
                      Category
                    </label>
                    <div className="relative">
                      <select
                        value={filters.category}
                        onChange={(e) =>
                          setFilters({ ...filters, category: e.target.value })
                        }
                        className="appearance-none w-full p-3 pr-10 rounded-xl border dark:border-none bg-white dark:bg-gray-700 focus:ring-2 focus:ring-gray-900"
                      >
                        <option value="all">All Categories</option>
                        {categories.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Date preset */}
                  <div className="relative">
                    <label className="text-xs text-gray-400 mb-1 block">
                      Date
                    </label>
                    <div className="relative">
                      <select
                        value={filters.datePreset}
                        onChange={(e) =>
                          setFilters({
                            ...filters,
                            datePreset: e.target.value as DatePreset,
                          })
                        }
                        className="appearance-none w-full p-3 pr-10 rounded-xl border dark:border-none bg-white dark:bg-gray-700 focus:ring-2 focus:ring-gray-900"
                      >
                        <option value="today">Today</option>
                        <option value="last7">Last 7 days</option>
                        <option value="thisMonth">This month</option>
                        <option value="custom">Custom range</option>
                      </select>
                      <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Custom range */}
                  {filters.datePreset === "custom" && (
                    <div className="flex gap-2">
                      <input
                        type="date"
                        value={filters.fromDate}
                        onChange={(e) =>
                          setFilters({ ...filters, fromDate: e.target.value })
                        }
                        className="flex-1 p-3 rounded-xl border dark:bg-gray-700"
                      />
                      <input
                        type="date"
                        value={filters.toDate}
                        onChange={(e) =>
                          setFilters({ ...filters, toDate: e.target.value })
                        }
                        className="flex-1 p-3 rounded-xl border dark:bg-gray-700"
                      />
                    </div>
                  )}

                  {/* Amount slider */}
                  <div className="space-y-2">
                    <label className="text-xs text-gray-400 mb-1 block">
                      Maximum Amount
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={0}
                        max={maxTransaction}
                        value={filters.maxAmount}
                        onChange={(e) =>
                          setFilters({
                            ...filters,
                            maxAmount: Number(e.target.value),
                          })
                        }
                        className="w-1/2 flex-1 h-2 rounded-lg appearance-none bg-gray-300 dark:bg-gray-700 "
                      />
                      <span className="text-sm w-1/3 text-gray-600 dark:text-gray-300">
                        {formatCurrency(filters.maxAmount)}
                      </span>
                    </div>
                  </div>

                  {hasActiveFilters && (
                    <div className="flex gap-3">
                      {/* Clear filters */}
                      <button
                        onClick={() =>
                          setFilters({
                            type: "all",
                            category: "all",
                            datePreset: "all",
                            fromDate: "",
                            toDate: "",
                            maxAmount: 0,
                          })
                        }
                        className="flex-1 py-2 text-sm rounded-lg border border-dashed hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                      >
                        Clear filters
                      </button>

                      {/* View results */}
                      <button
                        onClick={() => setShowFilters(false)}
                        className="flex-1 py-2 text-sm rounded-lg bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition"
                      >
                        View results
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Type filters */}
          <div className="flex gap-2 mb-4 overflow-x-auto sm:flex-wrap sm:overflow-visible">
            {TRANSACTION_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setFilters({ ...filters, type })}
                className={`shrink-0 px-4 py-2 rounded-full text-sm capitalize transition ${
                  filters.type === type
                    ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* TABLE */}
          <div className=" max-h-[37vh]  overflow-y-auto overflow-x-auto rounded-lg sm:max-h-[350px]">
            {/* desktop */}
            <div className="hidden sm:block">
              <table className="min-w-[640px] w-full text-sm">
                <thead className="sticky top-0 bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="p-3 text-left">Date</th>
                    <th className="p-3 text-left">Type</th>
                    <th className="p-3 text-center">Category</th>
                    <th className="p-3 text-right">Amount</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {sortedTransactions.map((t) => (
                    <tr
                      key={t.id}
                      className="bg-white dark:bg-gray-800 shadow-sm"
                    >
                      <td className="p-3">{formatDate(t.date)}</td>
                      <td className="p-3 text-left">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${typeBadge(
                            t.type
                          )}`}
                        >
                          {t.type}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <div className="font-medium">{t.category}</div>
                        {t.subcategory && (
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {t.subcategory}
                          </div>
                        )}
                      </td>
                      <td className="p-3 text-right font-semibold">
                        {formatCurrency(t.amount)}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => setDeleteTarget(t.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* mobile */}
            <div className="sm:hidden flex flex-col gap-3">
              {sortedTransactions.map((t) => (
                <div
                  key={t.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm flex flex-col gap-2"
                >
                  <div className="flex justify-between">
                    <div className="flex gap-2 items-center">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(t.date)}
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${typeBadge(
                          t.type
                        )}`}
                      >
                        {t.type}
                      </span>
                    </div>

                    <button
                      onClick={() => setDeleteTarget(t.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FiTrash2 />
                    </button>
                  </div>

                  <div className="flex justify-between">
                    <div>
                      <p className="font-medium">{t.category}</p>
                      {t.subcategory && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {t.subcategory}
                        </p>
                      )}
                    </div>

                    <span className="font-semibold mt-2">
                      {formatCurrency(t.amount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* delete modal */}
            <ConfirmModal
              isOpen={!!deleteTarget}
              title="Delete Transaction"
              description="Are you sure you want to delete this transaction? This action cannot be undone."
              confirmText="Delete"
              variant="danger"
              onCancel={() => setDeleteTarget(null)}
              onConfirm={() => {
                if (!deleteTarget) return;
                deleteTransaction(deleteTarget);
                setDeleteTarget(null);
              }}
            />
            {/* Export Modal */}
            <ConfirmModal
              isOpen={exportConfirm}
              title="Export Transactions"
              description="Do you want to export transactions?"
              confirmText="Export"
              onCancel={() => setExportConfirm(false)}
              onConfirm={() => {
                // trigger CSV download
                document
                  .querySelector<HTMLAnchorElement>("#csv-download")
                  ?.click();
                setExportConfirm(false);
              }}
            />

            {/* Hidden CSVLink to trigger download */}
            <CSVLink
              data={csvData}
              filename="transactions.csv"
              className="hidden"
              id="csv-download"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TransactionList;
