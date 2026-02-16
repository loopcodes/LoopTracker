import React, { useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatCurrency } from "../../utils/currencyHelpers";
import { formatDateLabel } from "../../utils/dateHelpers"
import { motion } from "framer-motion";

type ViewMode = "monthly" | "yearly";

const SavingsChart: React.FC = () => {
  const transactions = useStore((s) => s.transactions);
  const [view, setView] = useState<ViewMode>("monthly");

  const chartData = useMemo(() => {
    const savingsMap = new Map<string, number>();

    transactions
      .filter((t) => t.type === "savings")
      .forEach((t) => {
        const key =
          view === "monthly"
            ? t.date.slice(0, 7) // YYYY-MM
            : t.date.slice(0, 4); // YYYY

        savingsMap.set(key, (savingsMap.get(key) || 0) + t.amount);
      });

    if (view === "monthly") {
      const year =
        savingsMap.size > 0
          ? Array.from(savingsMap.keys())[0].slice(0, 4)
          : new Date().getFullYear().toString();

      // Jan → Dec
      return Array.from({ length: 12 }, (_, i) => {
        const month = String(i + 1).padStart(2, "0");
        const key = `${year}-${month}`;

        return {
          date: key,
          saved: savingsMap.get(key) || 0,
        };
      });
    }

    // Yearly
    return Array.from(savingsMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, saved]) => ({ date, saved }));
  }, [transactions, view]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
    >
      <div className="p-4 rounded-2xl shadow-sm bg-white dark:bg-gray-800">
        {/* Header */}
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-bold text-gray-900 dark:text-gray-100">
            Savings Trend
          </h2>

          {/* Toggle buttons */}
          <div className="flex p-1 gap-1 rounded-lg overflow-hidden  bg-gray-100 dark:bg-gray-700">
            <button
              onClick={() => setView("monthly")}
              className={`px-3 py-1 text-xs transition rounded-lg ${
                view === "monthly"
                  ? "bg-purple-600 text-white "
                  : "bg-transparent text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setView("yearly")}
              className={`px-3 py-1 text-xs  transition rounded-lg ${
                view === "yearly"
                  ? "bg-purple-600 text-white "
                  : "bg-transparent text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {chartData.length ? (
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient
                  id="savingsGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#9C27B0" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#9C27B0" stopOpacity={0.05} />
                </linearGradient>
              </defs>

              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                dy={10}
                tickFormatter={(v) => formatDateLabel(v, view)}
              />

              <YAxis hide />

              <Tooltip
                contentStyle={{
                  border: "none",
                  borderRadius: 8,
                }}
                labelStyle={{ display: "none" }}
                formatter={(value: number | string | undefined) =>
                  formatCurrency(value ?? 0)
                }
                labelFormatter={(v) => formatDateLabel(v as string, view)}
              />

              <Area
                type="monotone"
                dataKey="saved"
                stroke="#9C27B0"
                fill="url(#savingsGradient)"
                strokeWidth={2}
                isAnimationActive
                animationDuration={600}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-400 text-sm">No savings data yet</p>
        )}
      </div>
    </motion.div>
  );
};

export default SavingsChart;
