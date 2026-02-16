import React from "react";
import { FiEdit2 } from "react-icons/fi";
import { TbSettings } from "react-icons/tb";
import { formatCurrency } from "../../utils/currencyHelpers";

type Props = {
  name: string;
  spent: number;
  limit?: number;
  onEdit: () => void;
};

const CategoryCard: React.FC<Props> = ({
  name,
  spent,
  limit,
  onEdit,
}) => {
  const percent = limit ? Math.min((spent / limit) * 100, 100) : 0;

  const barColor = !limit
    ? "bg-gray-300 dark:bg-gray-600"
    : percent < 70
    ? "bg-blue-500"
    : percent < 100
    ? "bg-yellow-500"
    : "bg-red-500";

  return (
    <div className="p-4 rounded-2xl shadow-sm bg-white dark:bg-gray-800 space-y-3">
      <div className="flex justify-between items-center">
        <h4 className="font-medium text-gray-900 dark:text-gray-100">
          {name}
        </h4>

        <button
          onClick={onEdit}
          className="flex items-center gap-1 text-blue-500 hover:text-blue-600 text-xs font-medium transition"
        >
          {limit ? (
            <>
              <FiEdit2 className="w-3.5 h-3.5" />
             
            </>
          ) : (
            <>
              <TbSettings className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Footer */}
      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>{limit ? formatCurrency(spent) : "—"}</span>
        <span>{limit ? formatCurrency(limit) : "—"}</span>
      </div>
    </div>
  );
};

export default CategoryCard;
