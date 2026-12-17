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
import { getLocalDateString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";

export default function BarChartComponent({ mode = "monthly" }) {
  const { expenses, monthlyExpense, totalIncome, isLoading } = useExpense();
  const axisColor = document.documentElement.classList.contains("dark") ? "#94a3b8" : "#64748b";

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
        expense: expenses
          .filter((expense) => expense.date === dateKey)
          .reduce((sum, expense) => sum + Number(expense.amount), 0),
      };
    });
    bars = [{ key: "expense", color: "#8b5cf6" }];
  } else if (mode === "incomeExpense") {
    chartData = [
      { label: "Income", income: Number(totalIncome || 0) },
      { label: "Expense", expense: monthlyExpense },
    ];
    bars = [
      { key: "income", color: "#10b981" },
      { key: "expense", color: "#f43f5e" },
    ];
  } else {
    const monthNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    const totals = {};

    expenses.forEach((expense) => {
      const date = new Date(`${expense.date}T00:00:00`);
      if (date.getFullYear() === new Date().getFullYear()) {
        totals[date.getMonth()] = (totals[date.getMonth()] || 0) + Number(expense.amount);
      }
    });
    chartData = monthNames.map((label, index) => ({
      label,
      expense: totals[index] || 0,
    }));
    bars = [{ key: "expense", color: "#4f46e5" }];
  }

  if (isLoading) return <Loader rows={3} />;
  if (chartData.every((item) => !Object.values(item).some((value) => typeof value === "number" && value > 0))) {
    return <p className="text-sm text-slate-400 text-center py-16">No spending data to display.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={chartData} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" opacity={0.7} />
        <XAxis dataKey="label" stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} />
        <YAxis stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} tickFormatter={(value) => `₹${Math.round(value / 1000)}k`} />
        <Tooltip
          formatter={(value) => formatCurrency(value)}
          cursor={{ fill: "#5B45E8", opacity: 0.06 }}
          contentStyle={{ borderRadius: 16, border: "1px solid #e2e8f0", boxShadow: "0 12px 30px rgba(15,23,42,.12)" }}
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