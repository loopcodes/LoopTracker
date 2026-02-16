import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { motion } from "framer-motion";

type Recommendation = {
  text: string;
  level: "high" | "medium" | "low";
};

const Recommendations: React.FC = () => {
  const { transactions, budget, categoryBudgets } = useStore();

  const recommendations = useMemo<Recommendation[]>(() => {
    const recs: Recommendation[] = [];

    // Total spending
    const totalSpent = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    // Overall budget checks
    if (totalSpent > budget) {
      recs.push({
        text: "You have exceeded your monthly budget! Review your budget immediately.",
        level: "high",
      });
    } else if (totalSpent > budget * 0.8) {
      recs.push({
        text: "You're close to your budget limit. Spend wisely.",
        level: "medium",
      });
    }

    // Category-level budget checks
    categoryBudgets.forEach((b) => {
      const spent = transactions
        .filter((t) => t.type === "expense" && t.category === b.category)
        .reduce((sum, t) => sum + t.amount, 0);

      if (spent > b.limit) {
        recs.push({
          text: `Spending in ${b.category} is over its budget.`,
          level: "high",
        });
      } else if (spent > b.limit * 0.8) {
        recs.push({
          text: `You are close to exceeding the budget for ${b.category}.`,
          level: "medium",
        });
      }
    });

    // Savings suggestion
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const savings = transactions
      .filter((t) => t.type === "savings")
      .reduce((sum, t) => sum + t.amount, 0);

    if (income > 0 && savings / income < 0.2) {
      recs.push({
        text: "Consider increasing your savings to at least 20% of your income.",
        level: "low",
      });
    }

    return recs;
  }, [transactions, budget, categoryBudgets]);

const getTextColor = (level: Recommendation["level"]) => {
  switch (level) {
    case "high":
      return "text-red-600 dark:text-red-500";
    case "medium":
      return "text-amber-600 dark:text-amber-500";
    case "low":
      return "text-blue-600 dark:text-blue-500";
  }
};


  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="rounded-2xl p-5 bg-white dark:bg-gray-800 shadow-sm">
        <h2 className="flex items-center gap-2 font-bold text-gray-900 dark:text-gray-100 mb-4">
          Recommendations
          {recommendations.length > 0 && (
            <span className="text-sm text-red-500">
              ({recommendations.length})
            </span>
          )}
        </h2>

        {recommendations.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">
            You're doing great! No immediate actions required.
          </p>
        ) : (
          <div className="max-h-32 overflow-y-auto pr-2">
            <ul className="space-y-3 text-sm">
              {recommendations.map((rec, idx) => (
<li
  key={idx}
  className={`flex items-start gap-2 ${getTextColor(rec.level)}`}
>

                  <span className="mt-0.5">
                    {rec.level === "high" && "⚠"}
                    {rec.level === "medium" && "⚠"}
                    {rec.level === "low" && "•"}
                  </span>
                  <span>{rec.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Recommendations;
