import React, { useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";
import { FiTrash2 } from "react-icons/fi";
import { motion } from "framer-motion";
import Banner from "../ui/Banner";
import ConfirmModal from "../ui/ConfirmModal";
import { formatWithCommas, sanitizeAmount } from "../../utils/currencyHelpers";

const SavingsGoals: React.FC = () => {
  const {
    savingsGoals,
    transactions,
    addSavingsGoal,
    addCustomSubcategory,
    deleteSavingsGoal,
    categories,
  } = useStore();

  const [isOpen, setIsOpen] = useState(false);
  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [error, setError] = useState("");

  const [banner, setBanner] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [goalToDelete, setGoalToDelete] = useState<{
    id: string;
    name: string;
    saved: number;
  } | null>(null);

  const savingsData = useMemo(() => {
    return savingsGoals.map((goal) => {
      const saved = transactions
        .filter((t) => t.type === "savings" && t.subcategory === goal.category)
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        id: goal.id,
        name: goal.name,
        target: goal.target,
        saved,
      };
    });
  }, [savingsGoals, transactions]);

  /* ---------------- Create Goal ---------------- */

  const handleCreateGoal = () => {
    const trimmedName = goalName.trim();
    const target = Number(targetAmount);

    // Validate
    if (!trimmedName) {
      setError("Goal name is required.");
      return;
    }
    if (!targetAmount || target <= 0) {
      setError("Enter a valid target amount.");
      return;
    }
    const exists = savingsGoals.some(
      (g) => g.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) {
      setError("A goal with this name already exists.");
      return;
    }

    // Add as subcategory under Savings
    addCustomSubcategory("Savings", trimmedName);

    // Add goal
    addSavingsGoal({
      name: trimmedName,
      target,
      category: trimmedName,
    });

    // Reset
    setGoalName("");
    setTargetAmount("");
    setError("");
    setIsOpen(false);

    // Show success banner
    setBanner({ message: "New goal added successfully!", type: "success" });
    setTimeout(() => setBanner(null), 3000);
  };

  /* ---------------- Delete Goal ---------------- */

  const handleDeleteGoal = () => {
    if (!goalToDelete) return;

    deleteSavingsGoal(goalToDelete.id);

    const savingsCategory = categories.find((c) => c.name === "Savings");
    if (savingsCategory) {
      savingsCategory.subcategories = savingsCategory.subcategories.filter(
        (sub) => sub !== goalToDelete.name
      );
    }

    setGoalToDelete(null);
    setDeleteModalOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-gray-900 dark:text-gray-100">
            Savings Goals
          </h2>
          <button
            onClick={() => setIsOpen(true)}
            className="h-9 w-9 rounded-full bg-purple-600 text-white flex items-center justify-center hover:bg-purple-700 transition"
          >
            +
          </button>
        </div>

        {/* Banner */}
        <Banner
          message={banner?.message || ""}
          type={banner?.type}
          isVisible={!!banner}
        />

        {/* Goals List */}
        <div className="space-y-4 max-h-[360px] overflow-y-auto">
          {savingsData.length === 0 && (
            <p className="text-sm text-gray-400">No savings goals yet.</p>
          )}

          {savingsData.map((goal) => {
            const percent = Math.min(
              Math.round((goal.saved / goal.target) * 100),
              100
            );
            const canDelete = goal.saved === 0;

            return (
              <div
                key={goal.id}
                className="p-5 rounded-2xl bg-white dark:bg-gray-800 shadow-sm relative"
              >
                <div className="flex justify-between mb-2 items-center">
                  <div className="flex gap-2 items-center">
                    <h3 className="font-medium">{goal.name}</h3>
                    <button
                      onClick={() => {
                        if (!canDelete) return;
                        setGoalToDelete(goal);
                        setDeleteModalOpen(true);
                      }}
                      className={`text-red-500 hover:text-red-700 transition ${
                        !canDelete ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      title={
                        canDelete
                          ? "Delete goal"
                          : "Cannot delete goal with transactions"
                      }
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                  <span className="text-sm text-gray-400">{percent}%</span>
                </div>

                <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-600 transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <div className="flex justify-between mt-2 text-sm">
                  <span>{formatCurrency(goal.saved)}</span>
                  <span className="text-gray-400">
                    {formatCurrency(goal.target)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Create Goal Modal */}
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl">
              <h3 className="text-lg font-semibold mb-1">
                Create Savings Goal
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                This will create a new savings category
              </p>
              {error && (
                <p className="mt-1 text-xs text-center text-red-500">{error}</p>
              )}
              {/* Goal Name */}
              <div className="mb-4">
                <label className="text-xs text-gray-500">Goal name</label>
                <input
                  value={goalName}
                  onChange={(e) => {
                    setGoalName(e.target.value);
                    setError("");
                  }}
                  placeholder="e.g. New Car, Travel Fund"
                  className="mt-1 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-purple-500"
                />
              </div>

              {/* Target Amount */}
              <div className="mb-6">
                <label className="text-xs text-gray-500">Target amount</label>
                <div className="relative mt-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                    ₦
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={formatWithCommas(targetAmount)}
                    onChange={(e) => {
                      const raw = sanitizeAmount(e.target.value);
                      if ((raw.match(/\./g) || []).length > 1) return;
                      setTargetAmount(raw);
                    }}
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-transparent pl-10 px-4 py-2.5 text-sm font-semibold outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setError("");
                  }}
                  className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateGoal}
                  className="px-5 py-2 rounded-xl bg-purple-600 text-white text-sm font-medium hover:bg-purple-700"
                >
                  Create Goal
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Confirm Delete Modal */}
        {goalToDelete && (
          <ConfirmModal
            isOpen={deleteModalOpen}
            title="Delete Goal"
            description={`Are you sure you want to delete "${goalToDelete.name}"?`}
            confirmText="Delete"
            variant="danger"
            onCancel={() => setDeleteModalOpen(false)}
            onConfirm={handleDeleteGoal}
          />
        )}
      </div>
    </motion.div>
  );
};

export default SavingsGoals;
