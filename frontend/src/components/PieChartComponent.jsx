import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useReducedMotion } from "framer-motion";
import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";
import { getCategoryMeta } from "../utils/categories";
import { formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";
import CategoryIcon from "./CategoryIcon";

export default function PieChartComponent({ items }) {
  const { expenses, isLoading } = useExpense();
  const { isDarkMode } = useTheme();
  const reduceMotion = useReducedMotion();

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
      <div className="flex h-[240px] items-center justify-center text-sm text-[#64748B] dark:text-[#9CA3AF]">
        No category data to display.
      </div>
    );
  }

  return (
    <div className="grid items-center gap-4 sm:grid-cols-[minmax(170px,1fr)_minmax(150px,1fr)]">
      <div className="relative h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={84}
              paddingAngle={3}
              stroke="none"
              isAnimationActive={!reduceMotion}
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
                backgroundColor: isDarkMode ? "#151D2B" : "#FFFFFF",
                borderRadius: 12,
                border: isDarkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid #E2E8F0",
                color: isDarkMode ? "#F9FAFB" : "#0F172A",
                boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-base font-bold tabular-nums text-[#0F172A] dark:text-[#F9FAFB] sm:text-lg">
            {formatCurrency(totalSpent)}
          </span>
          <span className="text-[11px] font-medium text-[#64748B] dark:text-[#9CA3AF]">
            Total Spent
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {categoryData.map((entry) => {
          const pct = totalSpent > 0 ? Math.round((entry.value / totalSpent) * 100) : 0;
          return (
            <div
              key={entry.name}
              className="flex items-center justify-between gap-2 text-xs sm:text-sm"
            >
              <span className="flex min-w-0 items-center gap-2 text-[#0F172A] dark:text-[#F9FAFB]">
                <CategoryIcon category={entry.name} className="p-1.5 text-xs" />
                <span className="truncate">{entry.name}</span>
              </span>
              <span className="shrink-0 font-semibold tabular-nums text-[#64748B] dark:text-[#9CA3AF]">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
