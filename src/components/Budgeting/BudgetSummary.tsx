import React, { useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import { FiEdit2 } from "react-icons/fi";
import { formatCurrency, formatWithCommas, sanitizeAmount } from "../../utils/currencyHelpers";
import Banner from "../ui/Banner";

const BudgetSummary: React.FC = () => {
  const { budget, setBudget, transactions } = useStore();

  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState(budget.toString());
  const [error, setError] = useState("");
  const [banner, setBanner] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Calculate total spent
  const totalSpent = useMemo(() => {
    return transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const remaining = budget - totalSpent;

  const showBanner = (
    message: string,
    type: "success" | "error" = "success",
  ) => {
    setBanner({ message, type });
    setTimeout(() => setBanner(null), 3000);
  };

  const handleSave = () => {
    const numericValue = Number(input);

    if (!input || numericValue <= 0) {
      setError("Please enter a valid budget amount.");
      return;
    }

    setBudget(numericValue);
    setEditing(false);
    setError("");
    showBanner("Monthly budget updated successfully");
  };

  return (
    <div className="space-y-4">
      <div
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory
      sm:grid sm:grid-cols-3 sm:overflow-visible
      mb-4"
      >
        {/* Budget Limit */}
        <div
          className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm
        shrink-0 w-[85%] snap-start
        sm:w-auto"
        >
          {!editing ? (
            <div className="flex items-center justify-between">
              <p className="text-gray-500 dark:text-gray-400 mb-2 text-sm">
                Budget Limit
              </p>
              <button
                onClick={() => {
                  setInput(budget.toString());
                  setEditing(true);
                }}
                className="text-sm text-blue-500 hover:underline"
              >
                <FiEdit2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  ₦
                </span>
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={formatWithCommas(input)}
                  onChange={(e) => {
                    const raw = sanitizeAmount(e.target.value);
                    if ((raw.match(/\./g) || []).length > 1) return;
                    setInput(raw);
                    setError("");
                  }}
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-transparent pl-10 px-4 py-2.5 text-sm font-semibold outline-none focus:border-blue-500"
                />
              </div>

              {error && <p className="text-xs text-red-500">{error}</p>}

              <div className="flex justify-end gap-2 ">
                <button
                  onClick={() => {
                    setEditing(false);
                    setError("");
                  }}
                  className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </>
          )}

          {!editing && (
            <p className="text-2xl font-semibold">{formatCurrency(budget)}</p>
          )}
        </div>

        {/* Total Spent */}
        <div
          className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm
        shrink-0 w-[85%] snap-start
        sm:w-auto"
        >
          <p className="text-gray-500 dark:text-gray-400 mb-2 text-sm">Spent</p>
          <p className="text-2xl font-semibold">{formatCurrency(totalSpent)}</p>
        </div>

        {/* Remaining */}
        <div
          className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm
        shrink-0 w-[85%] snap-start
        sm:w-auto"
        >
          <p className="text-gray-500 dark:text-gray-400 mb-2 text-sm">Remaining</p>
          <p
            className={`text-2xl font-semibold ${
              remaining < 0
                ? "text-red-500"
                : "text-gray-900 dark:text-gray-100"
            }`}
          >
            {formatCurrency(remaining)}
          </p>
        </div>
      </div>

      {/* Warning */}
      {remaining < 0 && (
        <p className="text-sm text-red-500 text-center">
          ⚠ You have exceeded your monthly budget
        </p>
      )}

      {/* Banner */}
      <Banner
        isVisible={!!banner}
        message={banner?.message || ""}
        type={banner?.type}
      />
    </div>
  );
};

export default BudgetSummary;
