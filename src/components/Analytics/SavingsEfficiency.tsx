import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";

const SavingsEfficiency: React.FC = () => {
  const { transactions } = useStore();

  const efficiency = useMemo(() => {
    const income = transactions
      .filter(t => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);

    const savings = transactions
      .filter(t => t.type === "savings")
      .reduce((s, t) => s + t.amount, 0);

    return income ? Math.round((savings / income) * 100) : 0;
  }, [transactions]);

  return (
    <div className="flex flex-col w-full rounded-2xl p-5 bg-white items-center justify-center dark:bg-gray-800 shadow-sm space-y-2">
      <p className="text-sm text-gray-400">Savings Efficiency</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
        {efficiency}%
      </p>
      <p className="text-xs text-gray-400">of income saved</p>
    </div>
  );
};

export default SavingsEfficiency;
