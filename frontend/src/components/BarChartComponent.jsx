import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useReducedMotion } from "framer-motion";
import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";
import { getLocalDateString } from "../utils/date";
import { formatCompactCurrency, formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";

export default function BarChartComponent({ mode = "monthly", items }) {
  const { expenses, monthlyExpense, totalIncome, isLoading } = useExpense();
  const { isDarkMode } = useTheme();
  const reduceMotion = useReducedMotion();
  const sourceExpenses = items ?? expenses;

  const axisColor = isDarkMode ? "#9CA3AF" : "#64748B";
  const gridColor = isDarkMode ? "rgba(255,255,255,0.06)" : "#E2E8F0";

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
    bars = [{ key: "expense", color: isDarkMode ? "#10B981" : "#059669" }];
  } else if (mode === "incomeExpense") {
    chartData = [
      { label: "Income", income: Number(totalIncome || 0) },
      { label: "Expense", expense: monthlyExpense },
    ];
    bars = [
      { key: "income", color: "#22C55E" },
      { key: "expense", color: "#F87171" },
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
    bars = [{ key: "expense", color: isDarkMode ? "#10B981" : "#059669" }];
  }

  if (isLoading) return <Loader rows={3} />;
  if (
    chartData.every(
      (item) => !Object.values(item).some((value) => typeof value === "number" && value > 0)
    )
  ) {
    return (
      <p className="py-16 text-center text-sm text-[#64748B] dark:text-[#9CA3AF]">
        No spending data to display.
      </p>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={chartData} barCategoryGap="30%">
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
          cursor={{ fill: isDarkMode ? "rgba(255,255,255,0.04)" : "rgba(15,23,42,0.04)" }}
          contentStyle={{
            backgroundColor: isDarkMode ? "#151D2B" : "#FFFFFF",
            borderRadius: 12,
            border: isDarkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid #E2E8F0",
            color: isDarkMode ? "#F9FAFB" : "#0F172A",
            boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
          }}
        />
        {bars.map((bar) => (
          <Bar
            key={bar.key}
            dataKey={bar.key}
            fill={bar.color}
            isAnimationActive={!reduceMotion}
            radius={[6, 6, 2, 2]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
