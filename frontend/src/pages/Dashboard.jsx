import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { LuChartArea, LuChartLine, LuChartPie } from "react-icons/lu";
import { useExpense } from "../context/ExpenseContext";
import SummaryGrid from "../components/dashboard/SummaryGrid";
import AnalyticsCard from "../components/dashboard/AnalyticsCard";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import AIInsightCard from "../components/dashboard/AIInsightCard";
import BudgetOverview from "../components/dashboard/BudgetOverview";
import AreaChartComponent from "../components/AreaChartComponent";
import LineChartComponent from "../components/LineChartComponent";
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
    <div className="space-y-4 sm:space-y-5">
      {/* Row 1: Asymmetric Financial Summary Bento */}
      <SummaryGrid
        savings={savings}
        totalIncome={totalIncome}
        monthlyExpense={monthlyExpense}
        prevMonthExpense={prevMonthExpense}
      />

      {/* Row 2: Income vs Expenses + Category Breakdown */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <AnalyticsCard
          title="Income vs Expenses"
          subtitle="Cash flow over time"
          icon={<LuChartArea />}
          className="xl:col-span-7"
          action={
            <select
              aria-label="Chart timeframe"
              value={chartMonths}
              onChange={(e) => setChartMonths(Number(e.target.value))}
              className="fintech-input w-auto py-1.5 px-3 text-xs dark:bg-[#111827]"
            >
              <option value={6} className="dark:bg-[#151D2B]">
                Last 6 Months
              </option>
              <option value={12} className="dark:bg-[#151D2B]">
                Last 12 Months
              </option>
              <option value={3} className="dark:bg-[#151D2B]">
                Last 3 Months
              </option>
            </select>
          }
        >
          <AreaChartComponent monthsCount={chartMonths} />
        </AnalyticsCard>

        <AnalyticsCard
          title="Category-wise Expenses"
          subtitle={currentMonthExpenses.length > 0 ? "Current month share" : "All recorded"}
          icon={<LuChartPie />}
          className="xl:col-span-5"
        >
          <PieChartComponent
            items={currentMonthExpenses.length > 0 ? currentMonthExpenses : expenses}
          />
        </AnalyticsCard>
      </div>

      {/* Row 3: Monthly Spending Trend + Budget Overview */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <AnalyticsCard
          title="Monthly Spending Trend"
          subtitle="Last 6 months"
          icon={<LuChartLine />}
          className="xl:col-span-7"
        >
          <LineChartComponent />
        </AnalyticsCard>

        <BudgetOverview
          budgets={budgets}
          expenses={expenses}
          className="xl:col-span-5"
        />
      </div>

      {/* Row 4: Recent Transactions + AI Insights */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <RecentTransactions
          expenses={expenses}
          isLoading={isLoading}
          onEdit={editExpense}
          onAddExpense={openAddExpense}
          onDelete={deleteExpense}
          className="xl:col-span-8"
        />

        <AIInsightCard
          monthlyExpense={monthlyExpense}
          prevMonthExpense={prevMonthExpense}
          totalIncome={totalIncome}
          savings={savings}
          topCategory={topCategory}
          className="xl:col-span-4"
        />
      </div>
    </div>
  );
}
