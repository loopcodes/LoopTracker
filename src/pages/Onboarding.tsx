import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { motion, AnimatePresence } from "framer-motion";
import { formatWithCommas, sanitizeAmount } from "../utils/currencyHelpers";
import { useNavigate } from "react-router-dom";
import Illustration from "../assets/onboarding.svg";

const Onboarding: React.FC = () => {
  const { setUser, setBudget } = useStore();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [budget, setBudgetInput] = useState("");

  const handleNext = () => {
    if (!name.trim()) return;
    setUser(name.trim());
    setStep(2);
  };

  const handleSubmit = () => {
    if (!budget) return;
    setBudget(Number(sanitizeAmount(budget)));
    navigate("/loader");
  };

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = sanitizeAmount(e.target.value);
    setBudgetInput(formatWithCommas(sanitized));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-tr from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-6">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-5xl bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Illustration side */}
          <div className="hidden lg:flex items-center justify-center bg-linear-to-br from-blue-600 to-indigo-600 dark:from-purple-700 dark:to-indigo-700 p-10">
            <motion.img
              src={Illustration}
              alt="Expense tracking illustration"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="max-w-sm w-full"
            />
          </div>

          {/* Form side */}
          <div className="p-8 sm:p-10">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              className="flex items-center justify-center mb-10"
            >
              <span className="text-5xl font-bold text-blue-600 dark:text-purple-400">
                ∞
              </span>
              <span className="ml-2 mt-2 text-3xl font-semibold text-gray-900 dark:text-gray-100">
                Tracker
              </span>
            </motion.div>

            {/* Header */}
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center mb-8"
                >
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Hey There 👋
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Let’s personalize your experience
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center mb-8"
                >
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Almost there 🚀
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Set a monthly budget to get started
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Inputs */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.form
                  key="name"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleNext();
                  }}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 20, opacity: 0 }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-purple-400 transition"
                  />
                  <button className="w-full py-3 cursor-pointer rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 dark:from-purple-700 dark:to-indigo-700 text-white font-semibold">
                    Next
                  </button>
                </motion.form>
              )}

              {step === 2 && (
                <motion.form
                  key="budget"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                  }}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-gray-500">
                      ₦
                    </span>
                    <input
                      type="text"
                      placeholder="Monthly budget"
                      value={budget}
                      onChange={handleBudgetChange}
                      className="w-full pl-10 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-purple-400 transition"
                    />
                  </div>
                  <button className="w-full py-3 cursor-pointer rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 dark:from-purple-700 dark:to-indigo-700 text-white font-semibold">
                    Get Started
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Onboarding;
