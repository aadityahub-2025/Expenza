import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";
import { formatCompactCurrency, formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";

export default function LineChartComponent({ items }) {
  const { expenses, isLoading } = useExpense();
  const { isDarkMode } = useTheme();
  const sourceExpenses = items ?? expenses;

  const axisColor = isDarkMode ? "#94a3b8" : "#64748b";
  const gridColor = isDarkMode ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)";

  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));
    return {
      key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      label: date.toLocaleDateString("en-IN", { month: "short" }),
    };
  });

  const chartData = months.map((month) => ({
    label: month.label,
    amount: sourceExpenses
      .filter((expense) => expense.date.startsWith(month.key))
      .reduce((sum, expense) => sum + Number(expense.amount), 0),
  }));

  if (isLoading) return <Loader rows={3} />;
  if (chartData.every((item) => item.amount === 0)) {
    return <p className="py-16 text-center text-sm text-slate-400">No trend data to display.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={gridColor} />
        <XAxis dataKey="label" stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} />
        <YAxis
          stroke={axisColor}
          tickLine={false}
          axisLine={false}
          fontSize={12}
          width={56}
          tickFormatter={formatCompactCurrency}
        />
        <Tooltip
          formatter={(value) => formatCurrency(value)}
          contentStyle={{
            backgroundColor: isDarkMode ? "rgba(18, 20, 48, 0.94)" : "rgba(255, 255, 255, 0.96)",
            borderRadius: 16,
            border: isDarkMode ? "1px solid rgba(255,255,255,0.14)" : "1px solid #e2e8f0",
            color: isDarkMode ? "#f8fafc" : "#0f172a",
            boxShadow: "0 14px 35px rgba(4,6,22,0.35)",
          }}
        />
        <Line
          type="monotone"
          dataKey="amount"
          stroke="#a78bfa"
          strokeWidth={3}
          dot={{ r: 4, fill: "#a78bfa", strokeWidth: 2, stroke: "#ffffff" }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
