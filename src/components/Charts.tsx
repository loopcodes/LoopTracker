import React from "react";
import BudgetBar from "../components/charts/budgetBar";
import ExpenseChart from "../components/charts/expenseChart";
import TrendChart from "../components/charts/trendChart";
import SavingsCard from "./Savings/SavingsCard";
import RecentTransactions from "./Transactions/RecentTransactions";

const Charts: React.FC = () => {
  return (
    <div
      className="
        grid grid-cols-1
        md:grid-cols-[3fr_2fr]
        lg:grid-cols-[2fr_1fr]
        gap-4
      "
    >
      {/* Left: Charts */}
      <div className="space-y-4">
        <TrendChart />
        <ExpenseChart />
      </div>

      {/* Right: Supporting widgets */}
      <div className="space-y-4">
        <BudgetBar />
        <SavingsCard />
        <RecentTransactions />
      </div>
    </div>
  );
};

export default Charts;
