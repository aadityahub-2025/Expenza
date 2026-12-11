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
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" stroke="#888" />
        <YAxis stroke="#888" />
        <Tooltip formatter={(value) => formatCurrency(value)} />
        {bars.map((bar) => (
          <Bar
            key={bar.key}
            dataKey={bar.key}
            fill={bar.color}
            radius={[4, 4, 0, 0]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}