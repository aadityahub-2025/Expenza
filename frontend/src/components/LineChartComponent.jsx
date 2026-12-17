import {
  ResponsiveContainer,
  LineChart,
  Line,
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

export default function LineChartComponent({ items }) {
  const { expenses, isLoading } = useExpense();
  const { isDarkMode } = useTheme();
  const reduceMotion = useReducedMotion();
  const sourceExpenses = items ?? expenses;

  const axisColor = isDarkMode ? "#9CA3AF" : "#64748B";
  const gridColor = isDarkMode ? "rgba(255,255,255,0.06)" : "#E2E8F0";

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
    return (
      <p className="py-16 text-center text-sm text-[#64748B] dark:text-[#9CA3AF]">
        No trend data to display.
      </p>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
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
            backgroundColor: isDarkMode ? "#151D2B" : "#FFFFFF",
            borderRadius: 12,
            border: isDarkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid #E2E8F0",
            color: isDarkMode ? "#F9FAFB" : "#0F172A",
            boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
          }}
        />
        <Line
          type="monotone"
          dataKey="amount"
          stroke="#10B981"
          strokeWidth={2.5}
          isAnimationActive={!reduceMotion}
          dot={{ r: 3.5, fill: "#10B981", strokeWidth: 2, stroke: isDarkMode ? "#0B0F19" : "#FFFFFF" }}
          activeDot={{ r: 5.5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
