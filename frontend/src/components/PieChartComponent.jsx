import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";
import { getCategoryMeta } from "../utils/categories";
import { formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";
import CategoryIcon from "./CategoryIcon";

export default function PieChartComponent({ items }) {
  const { expenses, isLoading } = useExpense();
  const { isDarkMode } = useTheme();

  const sourceExpenses = items ?? expenses;

  const categoryTotals = sourceExpenses.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = { name: item.category, value: 0 };
    }
    acc[item.category].value += Number(item.amount);
    return acc;
  }, {});

  const categoryData = Object.values(categoryTotals).sort((a, b) => b.value - a.value);
  const totalSpent = categoryData.reduce((sum, entry) => sum + entry.value, 0);

  if (isLoading) return <Loader rows={4} />;
  if (categoryData.length === 0) {
    return (
      <div className="flex h-[245px] items-center justify-center text-sm text-slate-400">
        No category data to display.
      </div>
    );
  }

  return (
    <div className="grid items-center gap-4 sm:grid-cols-[minmax(180px,1fr)_minmax(150px,1fr)]">
      <div className="relative h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={86}
              paddingAngle={3}
              stroke="none"
            >
              {categoryData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={getCategoryMeta(entry.name).color}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{
                backgroundColor: isDarkMode ? "rgba(18, 20, 48, 0.94)" : "rgba(255, 255, 255, 0.96)",
                borderRadius: 14,
                border: isDarkMode ? "1px solid rgba(255,255,255,0.14)" : "1px solid #e2e8f0",
                color: isDarkMode ? "#f8fafc" : "#0f172a",
                boxShadow: "0 14px 35px rgba(4,6,22,0.35)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center total */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            {formatCurrency(totalSpent)}
          </span>
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Total Spent
          </span>
        </div>
      </div>

      {/* Category breakdown list */}
      <div className="space-y-2.5">
        {categoryData.map((entry) => {
          const pct = totalSpent > 0 ? Math.round((entry.value / totalSpent) * 100) : 0;
          return (
            <div
              key={entry.name}
              className="flex items-center justify-between gap-2 text-xs sm:text-sm"
            >
              <span className="flex min-w-0 items-center gap-2 text-slate-700 dark:text-slate-200">
                <CategoryIcon category={entry.name} className="p-1.5 text-xs" />
                <span className="truncate">{entry.name}</span>
              </span>
              <span className="shrink-0 font-semibold text-slate-900 dark:text-white">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
