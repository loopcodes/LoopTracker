import React, { useState } from "react";
import { FiPlus, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import TransactionFormContent from "./TransactionFormContent";

const TransactionForm: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ================= DESKTOP (INLINE FORM) ================= */}
      <div className="hidden lg:block">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-xl rounded-2xl bg-white dark:bg-gray-800 shadow-sm p-6"
        >
          <h2 className="text-lg font-semibold mb-4">Add Transaction</h2>
          <TransactionFormContent />
        </motion.div>
      </div>

      {/* ================= MOBILE + TABLET FAB ================= */}
      <div className="lg:hidden">
        <button
          onClick={() => setOpen(true)}
          className="
            fixed left-1/2 -translate-x-1/2 z-40
            flex items-center gap-2
            p-3 rounded-full
            bg-black text-white dark:bg-white dark:text-black dark:hover:text-white hover:bg-gray-700
            shadow-lg
            active:scale-95 transition
          "
        >
          <FiPlus />
          Add Transaction
        </button>
      </div>

      {/* ================= MOBILE / TABLET MODAL ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="
              fixed inset-0 z-50 bg-black/50
              flex items-end md:items-center
              justify-center
              lg:hidden
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="
                w-full md:w-[480px]
                bg-white dark:bg-gray-800
                rounded-t-3xl md:rounded-2xl
                p-5
                max-h-[90vh] overflow-y-auto
              "
              initial={{
                y: "100%",
                opacity: 0,
                scale: 0.98,
              }}
              animate={{
                y: 0,
                opacity: 1,
                scale: 1,
              }}
              exit={{
                y: "100%",
                opacity: 0,
                scale: 0.98,
              }}
              transition={{ type: "spring", damping: 25 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Add Transaction</h2>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <FiX size={20} />
                </button>
              </div>

              <TransactionFormContent onSuccess={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default TransactionForm;
