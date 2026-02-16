import React, { useState } from "react";
import { useStore } from "../../store/useStore";
import { FiPlus, FiChevronDown } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import Banner from "../ui/Banner";
import {
  formatDate,
  formatInputDate,
  getToday,
  getYesterday,
} from "../../utils/dateHelpers";
import {
  formatWithCommas,
  sanitizeAmount,
} from "../../utils/currencyHelpers";

interface TransactionFormContentProps {
  onSuccess?: () => void;
}

const TransactionFormContent: React.FC<TransactionFormContentProps> = ({
  onSuccess,
}) => {
  const { addTransaction, categories, addCustomSubcategory } = useStore();

  const [category, setCategory] = useState(categories[0]?.name || "");
  const [subcategory, setSubcategory] = useState(
    categories[0]?.subcategories?.[0] || ""
  );
  const [showCustomSub, setShowCustomSub] = useState(false);
  const [customSubcategory, setCustomSubcategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(formatInputDate());
  const [showPicker, setShowPicker] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const activeCategory = categories.find((c) => c.name === category);
  const type = activeCategory?.type ?? "expense";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalSubcategory = showCustomSub
      ? customSubcategory.trim()
      : subcategory;

    const nextErrors: Record<string, string> = {};

    if (!amount || Number(amount) <= 0)
      nextErrors.amount = "Enter a valid amount";

    if (!finalSubcategory)
      nextErrors.subcategory = "Select or add a subcategory";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    if (showCustomSub) {
      addCustomSubcategory(category, finalSubcategory);
    }

    addTransaction({
      type,
      category,
      subcategory: finalSubcategory,
      amount: Number(amount),
      date,
    });

    setBanner({ message: "Transaction added successfully!", type: "success" });

    setTimeout(() => setBanner(null), 3000);

    setAmount("");
    setCustomSubcategory("");
    setShowCustomSub(false);
    setErrors({});

    onSuccess?.();
  };

  const fieldBase =
    "w-full rounded-lg border dark:border-none px-4 py-2.5 text-sm bg-white dark:bg-gray-700 focus:outline-none focus:ring-1 focus:ring-white transition";

  return (
    <>
      <Banner
        message={banner?.message || ""}
        type={banner?.type}
        isVisible={!!banner}
      />


      <form onSubmit={handleSubmit} className="space-y-4">
        {/* CATEGORY */}
        <div>
          <label className="text-xs mb-1 block text-gray-500">Category</label>
          <div className="relative flex items-center gap-3">
            {activeCategory && (
              <span
                className="w-3.5 h-3.5 rounded-full shrink-0"
                style={{ backgroundColor: activeCategory.color }}
              />
            )}

            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                const next = categories.find(
                  (c) => c.name === e.target.value
                );
                setSubcategory(next?.subcategories?.[0] || "");
                setShowCustomSub(false);
              }}
              className={`${fieldBase} appearance-none`}
            >
              {categories.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* SUBCATEGORY */}
        {activeCategory && (
          <div>
            <label className="text-xs mb-1 block text-gray-500">
              Subcategory
            </label>

            {!showCustomSub ? (
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <select
                    value={subcategory}
                    onChange={(e) => setSubcategory(e.target.value)}
                    className={`${fieldBase} appearance-none`}
                  >
                    {activeCategory.subcategories.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                <button
                  type="button"
                  onClick={() => setShowCustomSub(true)}
                  className="px-3 rounded-xl border bg-black text-white dark:bg-white dark:text-black dark:hover:text-white hover:bg-gray-700" 
                >
                  <FiPlus />
                </button>
              </div>
            ) : (
              <input
                type="text"
                placeholder="Custom subcategory"
                value={customSubcategory}
                onChange={(e) => setCustomSubcategory(e.target.value)}
                className={fieldBase}
              />
            )}

            {errors.subcategory && (
              <p className="text-xs text-red-500 mt-1">
                {errors.subcategory}
              </p>
            )}
          </div>
        )}

        {/* AMOUNT */}
        <div>
          <label className="text-xs mb-1 block text-gray-500">Amount</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              ₦
            </span>
            <input
              type="text"
              inputMode="decimal"
              placeholder="0.00"
              value={formatWithCommas(amount)}
              onChange={(e) => {
                const raw = sanitizeAmount(e.target.value);
                if ((raw.match(/\./g) || []).length > 1) return;
                setAmount(raw);
              }}
              className={`${fieldBase} pl-8`}
            />
          </div>

          {errors.amount && (
            <p className="text-xs text-red-500 mt-1">{errors.amount}</p>
          )}
        </div>

        {/* DATE */}
        <div>
          <label className="text-xs mb-1 block text-gray-500">Date</label>

          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">{formatDate(date)}</span>
            <button
              type="button"
              onClick={() => setShowPicker((v) => !v)}
              className="text-blue-600 text-sm"
            >
              Change
            </button>
          </div>

          <div className="flex gap-2 mb-2">
            <button
              type="button"
              onClick={() => setDate(getToday())}
              className="px-3 py-1.5 text-xs rounded-lg border"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setDate(getYesterday())}
              className="px-3 py-1.5 text-xs rounded-lg border"
            >
              Yesterday
            </button>
          </div>

          <AnimatePresence>
            {showPicker && (
              <motion.input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className={fieldBase}
              />
            )}
          </AnimatePresence>
        </div>

        {/* ACTION */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2 rounded-xl border bg-black text-white dark:bg-white dark:text-black dark:hover:text-white hover:bg-gray-700"
          >
            Save
          </button>
        </div>
      </form>
    </>
  );
};

export default TransactionFormContent;
