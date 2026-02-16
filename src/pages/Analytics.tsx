import React from "react";
import ExpenseChart from "../components/charts/expenseChart";
import FinancialHealthScore from "../components/Analytics/FinancialHealthScore";
import SavingsEfficiency from "../components/Analytics/SavingsEfficiency";
import MonthComparison from "../components/Analytics/MonthComparison";
import SpendingSubcategories from "../components/Analytics/SpendingSubcategories";
import TrendChart from "../components/charts/trendChart";
import Recommendations from "../components/Analytics/Recommendations";
import SpendingCategories from "../components/Analytics/SpendingCategories";

const Analytics: React.FC = () => (
  <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4">
    <div className="space-y-4">
      <ExpenseChart />
      <div className="flex flex-col gap-4 sm:flex-row">
        <SpendingCategories />
        <SpendingSubcategories />
      </div>
      <Recommendations />
    </div>
    <div className="space-y-4">
      <div className="flex gap-4">
        <FinancialHealthScore />
        <SavingsEfficiency />
      </div>
      <MonthComparison />
      <TrendChart />
    </div>
  </div>
);

export default Analytics;
