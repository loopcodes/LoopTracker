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

const SpendingChart: React.FC = () => {
  const transactions = useStore((s) => s.transactions);
  const categories = useStore((s) => s.categories);
  const [view, setView] = useState<ViewMode>("monthly");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const chartData = useMemo(() => {
    const spendingMap = new Map<string, number>();

    transactions
      .filter(
        (t) =>
          t.type === "expense" &&
          (!selectedCategory || t.category === selectedCategory),
      )
      .forEach((t) => {
        const key =
          view === "monthly" ? t.date.slice(0, 7) : t.date.slice(0, 4);
        spendingMap.set(key, (spendingMap.get(key) || 0) + t.amount);
      });

    if (view === "monthly") {
      const year =
        spendingMap.size > 0
          ? Array.from(spendingMap.keys())[0].slice(0, 4)
          : new Date().getFullYear().toString();

      return Array.from({ length: 12 }, (_, i) => {
        const month = String(i + 1).padStart(2, "0");
        const key = `${year}-${month}`;
        return { date: key, spent: spendingMap.get(key) || 0 };
      });
    }

    return Array.from(spendingMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, spent]) => ({ date, spent }));
  }, [transactions, view, selectedCategory]);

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
            Spending Trend
          </h2>

          {/* View toggle */}
          <div className="flex p-1 gap-1 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
            <button
              onClick={() => setView("monthly")}
              className={`px-3 py-1 text-xs transition rounded-lg ${
                view === "monthly"
                  ? "bg-blue-600 text-white"
                  : "bg-transparent text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setView("yearly")}
              className={`px-3 py-1 text-xs transition rounded-lg ${
                view === "yearly"
                  ? "bg-blue-600 text-white"
                  : "bg-transparent text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Category selector */}
        <div
          className="
    flex gap-2 mb-3
    overflow-x-auto
    snap-x snap-mandatory
    px-4
    scrollbar-hide
    lg:flex-wrap lg:overflow-visible lg:snap-none lg:mx-0 lg:px-0
  "
        >
          <button
            onClick={() => setSelectedCategory(null)}
            className={`
    snap-start shrink-0
    px-3 py-1 rounded-lg text-sm whitespace-nowrap
    ${
      !selectedCategory
        ? "bg-blue-600 text-white"
        : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
    }
  `}
          >
            All Categories
          </button>

          {categories
            .filter((c) => c.type === "expense")
            .map((c) => (
              <button
                key={c.name}
                onClick={() => setSelectedCategory(c.name)}
                className={`
        snap-start shrink-0
        px-3 py-1 rounded-lg text-sm whitespace-nowrap
        ${
          selectedCategory === c.name
            ? "bg-blue-600 text-white"
            : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
        }
      `}
              >
                {c.name}
              </button>
            ))}
        </div>

        {/* Chart */}
        {chartData.length ? (
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient
                  id="spendingGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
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
                contentStyle={{ border: "none", borderRadius: 8 }}
                labelStyle={{ display: "none" }}
                formatter={(value: number | string | undefined) =>
                  formatCurrency(value ?? 0)
                }
                labelFormatter={(v) => formatDateLabel(v as string, view)}
              />

              <Area
                type="monotone"
                dataKey="spent"
                stroke="#3b82f6"
                fill="url(#spendingGradient)"
                strokeWidth={2}
                isAnimationActive
                animationDuration={600}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-400 text-sm">No expense data yet</p>
        )}
      </div>
    </motion.div>
  );
};

export default SpendingChart;
