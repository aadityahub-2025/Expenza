import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";
import { formatCompactCurrency, formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";

export default function AreaChartComponent({ monthsCount = 6 }) {
  const { expenses, totalIncome, isLoading } = useExpense();
  const { isDarkMode } = useTheme();

  const axisColor = isDarkMode ? "#94a3b8" : "#64748b";
  const gridColor = isDarkMode ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)";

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
      <div className="flex h-[250px] items-center justify-center text-sm text-slate-400">
        Add expenses or configure your monthly income to see cash flow trends.
      </div>
    );
  }

  return (
    <div>
      <ResponsiveContainer width="100%" height={245}>
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.42} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={gridColor} />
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
              backgroundColor: isDarkMode ? "rgba(18, 20, 48, 0.92)" : "rgba(255, 255, 255, 0.96)",
              borderRadius: 16,
              border: isDarkMode ? "1px solid rgba(255,255,255,0.14)" : "1px solid #e2e8f0",
              color: isDarkMode ? "#f8fafc" : "#0f172a",
              boxShadow: "0 14px 35px rgba(4,6,22,0.35)",
            }}
          />
          <Area
            type="monotone"
            dataKey="income"
            stroke="#34d399"
            strokeWidth={3}
            fill="url(#incomeGrad)"
            dot={false}
            activeDot={{ r: 6, fill: "#34d399", stroke: "#ffffff", strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="expenses"
            stroke="#a78bfa"
            strokeWidth={3}
            fill="url(#expenseGrad)"
            dot={false}
            activeDot={{ r: 6, fill: "#a78bfa", stroke: "#ffffff", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-3 flex items-center justify-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          Income
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
          Expenses
        </span>
      </div>
    </div>
  );
}
