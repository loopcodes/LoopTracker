import React from "react";

import SavingsGoal from "../components/Savings/SavingsGoals";
import SavingsOverview from "../components/Savings/SavingsSummary";
import SavingsActivity from "../components/Savings/SavingsActivity";
import SavingsChart from "../components/charts/savingsChart";
import InvestmentsCard from "../components/Savings/InvestmentsCard";

const Savings: React.FC = () => {
  return (
  <div
    className="
    grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4"
  >
      <div className=" space-y-4">
        <SavingsOverview />
        <SavingsChart />
        <SavingsActivity />
      </div>
      <div className="">
        <div className="mb-4">
          <InvestmentsCard />
        </div>
        <SavingsGoal />
      </div>
    </div>
  );
};

export default Savings;
