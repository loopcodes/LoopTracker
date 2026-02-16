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

type TrendMode = "daily" | "monthly" | "yearly";

const TrendChart: React.FC = () => {
  const transactions = useStore((s) => s.transactions);
  const [mode, setMode] = useState<TrendMode>("daily");

  // Prepare chart data
  const chartData = useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();

    const getKey = (date: string) => {
      if (mode === "daily") return date;
      if (mode === "monthly") return date.slice(0, 7);
      return date.slice(0, 4);
    };

    transactions.forEach((t) => {
      const key = getKey(t.date);
      if (!map.has(key)) map.set(key, { income: 0, expense: 0 });
      const entry = map.get(key)!;

      if (t.type === "income") entry.income += t.amount;
      if (t.type === "expense") entry.expense += t.amount;
    });

    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, values]) => ({ date, ...values }));
  }, [transactions, mode]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
    >
      <div className="p-3 sm:p-4 rounded-2xl shadow-sm bg-white dark:bg-gray-800">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 gap-2 sm:gap-0">
          <h2 className="font-bold text-gray-900 dark:text-gray-100">
            Financial Trend
          </h2>

          {/* Toggle */}
          <div className="flex gap-1 overflow-x-auto bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
            {(["daily", "monthly", "yearly"] as TrendMode[]).map((t) => (
              <button
                key={t}
                onClick={() => setMode(t)}
                className={`px-2 py-1 text-xs sm:text-sm rounded-md sm:px-3 shrink-0 transition ${
                  mode === t
                    ? "bg-linear-to-br from-blue-600 to-indigo-600 dark:from-purple-700 dark:to-indigo-700 text-white"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {chartData.length ? (
          <ResponsiveContainer width="100%" height={220} minHeight={180}>
            <AreaChart data={chartData}>
              {/* Gradients */}
              <defs>
                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.05} />
                </linearGradient>

                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05} />
                </linearGradient>
              </defs>

              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                dy={10}
                tickFormatter={(v) => formatDateLabel(v, mode)}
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
                labelFormatter={(v) => formatDateLabel(v, mode)}
              />

              <Area
                type="monotone"
                dataKey="income"
                stroke="#22c55e"
                fill="url(#incomeGradient)"
                strokeWidth={2}
                isAnimationActive
                animationDuration={600}
              />

              <Area
                type="monotone"
                dataKey="expense"
                stroke="#ef4444"
                fill="url(#expenseGradient)"
                strokeWidth={2}
                isAnimationActive
                animationDuration={600}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-400 text-sm">No data yet</p>
        )}
      </div>
    </motion.div>
  );
};

export default TrendChart;
