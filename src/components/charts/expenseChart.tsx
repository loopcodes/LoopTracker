import React, { useMemo } from "react";
import { useStore } from "../../store/useStore";
import { RadialBarChart, RadialBar, ResponsiveContainer } from "recharts";
import { getMonthKey } from "../../utils/dateHelpers";
import { motion } from "framer-motion";

const ExpenseChart: React.FC = () => {
  const { transactions, categories, selectedMonth } = useStore();

  const categoryData = useMemo(() => {
    return categories
      .map((c) => ({
        name: c.name,
        value: transactions
          .filter(
            (t) =>
              t.type === "expense" &&
              t.category === c.name &&
              getMonthKey(t.date) === selectedMonth
          )
          .reduce((a, b) => a + b.amount, 0),
        fill: c.color,
      }))
      .filter((c) => c.value > 0);
  }, [transactions, categories, selectedMonth]);

  const totalExpenses = categoryData.reduce((sum, c) => sum + c.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="p-3 sm:p-4 rounded-2xl shadow-sm bg-white dark:bg-gray-800">
        <h2 className="font-bold text-gray-900 dark:text-gray-100 mb-3 ">
          Expense Analytics
        </h2>

        {categoryData.length ? (
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Legend */}
            <div className="w-full md:w-1/2">
              <div className="flex flex-row md:flex-wrap gap-x-4 gap-y-2 overflow-x-auto sm:overflow-x-hidden scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-700">
                {categoryData.map((item) => {
                  const percentage = ((item.value / totalExpenses) * 100).toFixed(1);

                  return (
                    <div
                      key={item.name}
                      className="
                        flex items-center gap-2
                        shrink-0 w-[48%] sm:w-[30%] md:w-[45%]
                      "
                    >
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: item.fill }}
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300 truncate">
                        {item.name}
                      </span>
                      <span className="ml-auto text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {percentage}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chart */}
            <div className="w-full md:w-1/2 h-[220px] md:h-[250px] lg:h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  innerRadius="25%"
                  outerRadius="90%"
                  data={categoryData}
                  startAngle={90}
                  endAngle={-270}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={10}
                    background={{ fill: "var(--chart-bg)" }}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-400 mt-4">No data yet</p>
        )}
      </div>
    </motion.div>
  );
};

export default ExpenseChart;
