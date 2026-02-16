import React, { useState } from "react";
import { useStore } from "../../store/useStore";
import { formatWithCommas, sanitizeAmount } from "../../utils/currencyHelpers";
import ConfirmModal from "../ui/ConfirmModal";


type Props = {
  category: string;
  onClose: () => void;
  onSuccess: (message: string, type?: "success" | "error") => void;
};

const BudgetModal: React.FC<Props> = ({ category, onClose, onSuccess }) => {
  const { categoryBudgets, setCategoryBudget, removeCategoryBudget } =
    useStore();
  const existing = categoryBudgets.find((b) => b.category === category);
  const [value, setValue] = useState(existing?.limit?.toString() || "");
  const [error, setError] = useState("");
  const [showConfirmReset, setShowConfirmReset] = useState(false);


const handleSave = () => {
  if (!value || Number(value) <= 0) {
    setError("Please enter a valid budget amount.");
    return;
  }

  setCategoryBudget(category, Number(value));
  onSuccess(` ${category} Budget saved successfully! `);
  onClose();
};

const handleConfirmedRemove = () => {
  removeCategoryBudget(category);
  setValue("");
  setError("");
  setShowConfirmReset(false);
  onClose();
};

  return (
    <>
      
      {/* Budget Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        
        <div className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl space-y-4">
          
          <h3 className="text-lg font-semibold">
            
            {existing ? "Edit" : "Set"} Budget for {category}
          </h3>
          <div>
            
            <label className="text-xs text-gray-500 mb-1 block">
              
              Budget Amount
            </label>
            <div className="relative">
              
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                
                ₦
              </span>
              <input
                type="text"
                inputMode="decimal"
                placeholder="0.00"
                value={formatWithCommas(value)}
                onChange={(e) => {
                  const raw = sanitizeAmount(e.target.value);
                  if ((raw.match(/\./g) || []).length > 1) return;
                  setValue(raw);
                  setError("");
                }}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-transparent pl-10 px-4 py-2.5 text-sm font-semibold outline-none focus:border-blue-500"
              />
            </div>
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
          </div>
          <div className="flex justify-between gap-3 pt-2">
            
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700"
            >
              
              Cancel
            </button>
            <div className="flex gap-2">
              
              {existing && (
                <button
                  onClick={() => setShowConfirmReset(true)}
                  className="px-4 py-2 text-sm rounded-xl bg-red-600 text-white hover:bg-red-700"
                >
                  
                  Remove
                </button>
              )}
              <button
                onClick={handleSave}
                className="px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
              >
                
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Confirm Reset Modal */}
      <ConfirmModal
        isOpen={showConfirmReset}
        title="Remove Budget?"
        description="This will remove the budget limit for this category. You can set it again anytime."
        confirmText="Remove"
        variant="danger"
        onCancel={() => setShowConfirmReset(false)}
        onConfirm={handleConfirmedRemove}
      />
    </>
  );
};
export default BudgetModal;
