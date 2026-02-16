import React from "react";
import Charts from "../components/Charts";
import DashboardSummary from "../components/DashboardSummary";

const Dashboard: React.FC = () => {
  return (
    <div className="grid grid-col-1">
      <DashboardSummary />

      <div className="mt-4">
        <Charts />
      </div>
    </div>
  );
};

export default Dashboard;
