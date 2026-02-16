import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currencyHelpers";

const InvestmentsCard: React.FC = () => {
  const transactions = useStore((s) => s.transactions);

  const investments = useMemo(
    () =>
      transactions.filter(
        (t) =>
          t.type === "savings" &&
          t.subcategory === "Investments"
      ),
    [transactions]
  );

  const totalInvested = useMemo(
    () => investments.reduce((sum, t) => sum + t.amount, 0),
    [investments]
  );

  if (!investments.length) return null;

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-gray-800 shadow-sm">
      <p className="text-gray-500 dark:text-gray-400 text-sm">
        Investments
      </p>

      <p className="mt-2 text-2xl font-semibold">
        {formatCurrency(totalInvested)}
      </p>

      <p className="mt-1 text-xs text-gray-400">
        Total invested
      </p>
    </div>
  );
};

export default InvestmentsCard;
