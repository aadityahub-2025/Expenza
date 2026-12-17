import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { FaChartArea, FaChartPie } from "react-icons/fa";
import { useExpense } from "../context/ExpenseContext";
import SummaryGrid from "../components/dashboard/SummaryGrid";
import AnalyticsCard from "../components/dashboard/AnalyticsCard";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import AIInsightCard from "../components/dashboard/AIInsightCard";
import BudgetOverview from "../components/dashboard/BudgetOverview";
import AreaChartComponent from "../components/AreaChartComponent";
import PieChartComponent from "../components/PieChartComponent";
import { getLocalMonthString } from "../utils/date";

export default function Dashboard() {
  const { openAddExpense, editExpense } = useOutletContext();
  const {
    expenses,
    budgets,
    isLoading,
    deleteExpense,
    totalIncome,
    monthlyExpense,
    savings,
  } = useExpense();

  const [chartMonths, setChartMonths] = useState(6);

  const currentMonth = getLocalMonthString();
  const prevDate = new Date();
  prevDate.setDate(1);
  prevDate.setMonth(prevDate.getMonth() - 1);
  const prevMonth = getLocalMonthString(prevDate);

  const prevMonthExpense = expenses
    .filter((expense) => expense.date.startsWith(prevMonth))
    .reduce((sum, expense) => sum + Number(expense.amount), 0);

  const currentMonthExpenses = expenses.filter((expense) =>
    expense.date.startsWith(currentMonth)
  );

  const categoryTotals = currentMonthExpenses.reduce((totals, expense) => {
    totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount);
    return totals;
  }, {});
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="space-y-5">
      {/* Row 1: 4 Glowing KPI Cards */}
      <SummaryGrid
        savings={savings}
        totalIncome={totalIncome}
        monthlyExpense={monthlyExpense}
        prevMonthExpense={prevMonthExpense}
      />

      {/* Row 2: Smooth Income vs Expenses Curve + Category Donut */}
      <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <AnalyticsCard
          title="Income vs Expenses"
          icon={<FaChartArea />}
          action={
            <select
              aria-label="Chart timeframe"
              value={chartMonths}
              onChange={(e) => setChartMonths(Number(e.target.value))}
              className="rounded-xl border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 outline-none dark:border-white/15 dark:bg-white/[0.07] dark:text-slate-200"
            >
              <option value={6} className="dark:bg-[#141634]">
                Last 6 Months
              </option>
              <option value={12} className="dark:bg-[#141634]">
                Last 12 Months
              </option>
              <option value={3} className="dark:bg-[#141634]">
                Last 3 Months
              </option>
            </select>
          }
        >
          <AreaChartComponent monthsCount={chartMonths} />
        </AnalyticsCard>

        <AnalyticsCard title="Spending by Category" icon={<FaChartPie />}>
          <PieChartComponent
            items={currentMonthExpenses.length > 0 ? currentMonthExpenses : expenses}
          />
        </AnalyticsCard>
      </div>

      {/* Row 3: Recent Transactions + AI Insight + This Month's Budget */}
      <div className="grid gap-5 lg:grid-cols-3">
        <RecentTransactions
          expenses={expenses}
          isLoading={isLoading}
          onEdit={editExpense}
          onAddExpense={openAddExpense}
          onDelete={deleteExpense}
        />

        <AIInsightCard
          monthlyExpense={monthlyExpense}
          prevMonthExpense={prevMonthExpense}
          totalIncome={totalIncome}
          savings={savings}
          topCategory={topCategory}
        />

        <BudgetOverview budgets={budgets} expenses={expenses} />
      </div>
    </div>
  );
}
