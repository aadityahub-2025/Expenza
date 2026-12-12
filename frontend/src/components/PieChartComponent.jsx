import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { useExpense } from "../context/ExpenseContext";
import { getCategoryMeta } from "../utils/categories";
import Loader from "./Loader";
import CategoryIcon from "./CategoryIcon";
import { formatCurrency } from "../utils/formatCurrency";

export default function PieChartComponent() {
  const { expenses, isLoading } = useExpense();

  const categoryData = Object.values(
    expenses.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = {
          name: item.category,
          value: 0,
        };
      }

      acc[item.category].value += Number(item.amount);

      return acc;
    }, {})
  );

  if (isLoading) return <Loader rows={3} />;
  if (categoryData.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-16">No category data to display.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={categoryData}
          dataKey="value"
          nameKey="name"
          innerRadius={58}
          outerRadius={88}
          paddingAngle={3}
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
          contentStyle={{ borderRadius: 16, border: "1px solid #e2e8f0", boxShadow: "0 12px 30px rgba(15,23,42,.12)" }}
        />
        <Legend
          content={({ payload }) => (
            <div className="flex flex-wrap justify-center gap-3 pt-3">
              {payload?.map((item) => (
                <span key={item.value} className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
                  <CategoryIcon category={item.value} className="text-sm" />
                  {item.value}
                </span>
              ))}
            </div>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}