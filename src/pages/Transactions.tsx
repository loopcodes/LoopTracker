import React from "react";
import TransactionList from "../components/Transactions/TransactionList";
import TransactionForm from "../components/Transactions/TransactionForm";

const Transactions: React.FC = () => (
  <div
    className="
    grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4"
  >
    <div className="space-y-4">
      <TransactionList />
    </div>
    <div>
      <TransactionForm />
    </div>
  </div>
);

export default Transactions;
