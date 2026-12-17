import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useReducedMotion } from "framer-motion";
import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";
import { formatCompactCurrency, formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";

export default function AreaChartComponent({ monthsCount = 6 }) {
  const { expenses, totalIncome, isLoading } = useExpense();
  const { isDarkMode } = useTheme();
  const reduceMotion = useReducedMotion();

  const axisColor = isDarkMode ? "#9CA3AF" : "#64748B";
  const gridColor = isDarkMode ? "rgba(255,255,255,0.06)" : "#E2E8F0";

  const months = Array.from({ length: monthsCount }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (monthsCount - 1 - index));
    return {
      key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      label: date.toLocaleDateString("en-US", { month: "short" }),
    };
  });

  const chartData = months.map((month) => {
    const monthSpent = expenses
      .filter((expense) => expense.date.startsWith(month.key))
      .reduce((sum, expense) => sum + Number(expense.amount), 0);

    return {
      label: month.label,
      income: Number(totalIncome || 0),
      expenses: monthSpent,
    };
  });

  if (isLoading) return <Loader rows={4} />;

  const hasAnyData = chartData.some((d) => d.income > 0 || d.expenses > 0);
  if (!hasAnyData) {
    return (
      <div className="flex h-[240px] items-center justify-center text-sm text-[#64748B] dark:text-[#9CA3AF]">
        Add expenses or configure monthly income to see cash flow trends.
      </div>
    );
  }

  return (
    <div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22C55E" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#22C55E" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F87171" stopOpacity={0.26} />
              <stop offset="100%" stopColor="#F87171" stopOpacity={0.01} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis
            dataKey="label"
            stroke={axisColor}
            tickLine={false}
            axisLine={false}
            fontSize={12}
          />
          <YAxis
            stroke={axisColor}
            tickLine={false}
            axisLine={false}
            fontSize={12}
            width={56}
            tickFormatter={formatCompactCurrency}
          />
          <Tooltip
            formatter={(value, name) => [
              formatCurrency(value),
              name === "income" ? "Income" : "Expenses",
            ]}
            contentStyle={{
              backgroundColor: isDarkMode ? "#151D2B" : "#FFFFFF",
              borderRadius: 12,
              border: isDarkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid #E2E8F0",
              color: isDarkMode ? "#F9FAFB" : "#0F172A",
              boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
            }}
          />
          <Area
            type="monotone"
            dataKey="income"
            stroke="#22C55E"
            strokeWidth={2.5}
            fill="url(#incomeGrad)"
            isAnimationActive={!reduceMotion}
            dot={false}
            activeDot={{ r: 5, fill: "#22C55E", stroke: isDarkMode ? "#0B0F19" : "#FFFFFF", strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="expenses"
            stroke="#F87171"
            strokeWidth={2.5}
            fill="url(#expenseGrad)"
            isAnimationActive={!reduceMotion}
            dot={false}
            activeDot={{ r: 5, fill: "#F87171", stroke: isDarkMode ? "#0B0F19" : "#FFFFFF", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-3 flex items-center justify-center gap-6 text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
          Income
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
          Expenses
        </span>
      </div>
    </div>
  );
}
