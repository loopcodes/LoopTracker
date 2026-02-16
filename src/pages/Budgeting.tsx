import React from "react";
import CategoryBudgets from "../components/Budgeting/BudgetCategories";
import BudgetSummary from "../components/Budgeting/BudgetSummary";
import BudgetForecast from "../components/Budgeting/BudgetForecast";
// import BudgetComparison from "../components/Budgeting/BudgetCompare";
import SpendingChart from "../components/charts/spendingChart";

const Budgeting: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4">
      <div className="space-y-4">
        <BudgetSummary />
        <SpendingChart />
        <BudgetForecast />
        
      </div>
      <div className="">
        {/* <BudgetComparison /> */}
        <CategoryBudgets />
        
      </div>
    </div>
  );
};

export default Budgeting;
