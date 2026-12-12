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
import Loader from "./Loader";
import { formatCurrency } from "../utils/formatCurrency";

export default function LineChartComponent() {
  const { expenses, isLoading } = useExpense();
  const axisColor = document.documentElement.classList.contains("dark") ? "#94a3b8" : "#64748b";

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
    amount: expenses
      .filter((expense) => expense.date.startsWith(month.key))
      .reduce((sum, expense) => sum + Number(expense.amount), 0),
  }));

  if (isLoading) return <Loader rows={3} />;
  if (chartData.every((item) => item.amount === 0)) {
    return <p className="text-sm text-slate-400 text-center py-16">No trend data to display.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" opacity={0.7} />
        <XAxis dataKey="label" stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} />
        <YAxis stroke={axisColor} tickLine={false} axisLine={false} fontSize={12} tickFormatter={(value) => `₹${Math.round(value / 1000)}k`} />
        <Tooltip
          formatter={(value) => formatCurrency(value)}
          contentStyle={{ borderRadius: 16, border: "1px solid #e2e8f0", boxShadow: "0 12px 30px rgba(15,23,42,.12)" }}
        />
        <Line
          type="monotone"
          dataKey="amount"
          stroke="#5B45E8"
          strokeWidth={3}
          dot={{ r: 4, fill: "#5B45E8", strokeWidth: 2, stroke: "#ffffff" }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}