import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";
import { getLocalDateString } from "../utils/date";
import { formatCompactCurrency, formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";

export default function BarChartComponent({ mode = "monthly", items }) {
  const { expenses, monthlyExpense, totalIncome, isLoading } = useExpense();
  const { isDarkMode } = useTheme();
  const sourceExpenses = items ?? expenses;

  const axisColor = isDarkMode ? "#94a3b8" : "#64748b";
  const gridColor = isDarkMode ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)";

  let chartData;
  let bars;

  if (mode === "weekly") {
    const today = new Date();
    chartData = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      const dateKey = getLocalDateString(date);
      return {
        label: date.toLocaleDateString("en-IN", { weekday: "short" }),
        expense: sourceExpenses
          .filter((expense) => expense.date === dateKey)
          .reduce((sum, expense) => sum + Number(expense.amount), 0),
      };
    });
    bars = [{ key: "expense", color: "#a855f7" }];
  } else if (mode === "incomeExpense") {
    chartData = [
      { label: "Income", income: Number(totalIncome || 0) },
      { label: "Expense", expense: monthlyExpense },
    ];
    bars = [
      { key: "income", color: "#10b981" },
      { key: "expense", color: "#ec4899" },
    ];
  } else {
    const monthNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    const totals = {};

    sourceExpenses.forEach((expense) => {
      const date = new Date(`${expense.date}T00:00:00`);
      if (date.getFullYear() === new Date().getFullYear()) {
        totals[date.getMonth()] = (totals[date.getMonth()] || 0) + Number(expense.amount);
      }
    });
    chartData = monthNames.map((label, index) => ({
      label,
      expense: totals[index] || 0,
    }));
    bars = [{ key: "expense", color: "#8b5cf6" }];
  }

  if (isLoading) return <Loader rows={3} />;
  if (
    chartData.every(
      (item) => !Object.values(item).some((value) => typeof value === "number" && value > 0)
    )
  ) {
    return <p className="py-16 text-center text-sm text-slate-400">No spending data to display.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={chartData} barCategoryGap="30%">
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
          cursor={{ fill: isDarkMode ? "rgba(139, 92, 246, 0.1)" : "rgba(99, 102, 241, 0.08)" }}
          contentStyle={{
            backgroundColor: isDarkMode ? "rgba(18, 20, 48, 0.94)" : "rgba(255, 255, 255, 0.96)",
            borderRadius: 16,
            border: isDarkMode ? "1px solid rgba(255,255,255,0.14)" : "1px solid #e2e8f0",
            color: isDarkMode ? "#f8fafc" : "#0f172a",
            boxShadow: "0 14px 35px rgba(4,6,22,0.35)",
          }}
        />
        {bars.map((bar) => (
          <Bar
            key={bar.key}
            dataKey={bar.key}
            fill={bar.color}
            radius={[8, 8, 2, 2]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
