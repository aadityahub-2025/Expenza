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

export default function PieChartComponent() {
  const { expenses } = useExpense();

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

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={categoryData}
          dataKey="value"
          nameKey="name"
          outerRadius={80}
          label
        >
          {categoryData.map((entry) => (
            <Cell
              key={entry.name}
              fill={getCategoryMeta(entry.name).color}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}