import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";

const FinancialHealthScore: React.FC = () => {
  const { transactions, budget } = useStore();

  const { score, label, color } = useMemo(() => {
    const income = transactions
      .filter(t => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);

    const expenses = transactions
      .filter(t => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);

    const savings = transactions
      .filter(t => t.type === "savings")
      .reduce((s, t) => s + t.amount, 0);

    // If no budget and no income, show 0%
    if (budget <= 0 && income <= 0) {
      return { score: 0, label: "No Data", color: "text-gray-400" };
    }

    // Budget score (50% max)
    let budgetScore = 0;
    if (budget > 0) {
      const ratio = Math.max(0, 1 - expenses / budget); // 1 if no expenses, 0 if fully spent
      budgetScore = ratio * 50;
    }

    // Savings score (50% max)
    let savingsScore = 0;
    if (income > 0) {
      const ratio = Math.min(1, savings / income); // cap at 100%
      savingsScore = ratio * 50;
    }

    const totalScore = Math.min(100, Math.round(budgetScore + savingsScore));

    let scoreLabel = "Poor";
    let scoreColor = "text-red-500";
    if (totalScore >= 80) {
      scoreLabel = "Excellent";
      scoreColor = "text-green-500";
    } else if (totalScore >= 50) {
      scoreLabel = "Fair";
      scoreColor = "text-yellow-500";
    }

    return { score: totalScore, label: scoreLabel, color: scoreColor };
  }, [transactions, budget]);

  return (
    <div className="w-full rounded-2xl p-6 bg-white dark:bg-gray-800 shadow-sm text-center space-y-2">
      <p className="text-sm text-gray-400">Financial Health</p>
      <p className={`text-4xl font-bold ${color}`}>{score}%</p>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
  );
};

export default FinancialHealthScore;
