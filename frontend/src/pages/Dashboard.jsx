import { useOutletContext } from "react-router-dom";
import { useExpense } from "../context/ExpenseContext";
import { useAuth } from "../context/AuthContext";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import SummaryGrid from "../components/dashboard/SummaryGrid";
import AnalyticsCard from "../components/dashboard/AnalyticsCard";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import BudgetOverview from "../components/dashboard/BudgetOverview";
import QuickActions from "../components/dashboard/QuickActions";
import PieChartComponent from "../components/PieChartComponent";
import BarChartComponent from "../components/BarChartComponent";
import LineChartComponent from "../components/LineChartComponent";
import { getLocalDateString, getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";

export default function Dashboard() {
  const { openAddExpense, editExpense } = useOutletContext();
  const { user } = useAuth();
  const {
    expenses,
    budgets,
    isLoading,
    deleteExpense,
    totalIncome,
    totalExpense,
    monthlyExpense,
    savings,
  } = useExpense();

  const today = getLocalDateString();
  const currentMonth = getLocalMonthString();
  const todaysExpense = expenses
    .filter((expense) => expense.date === today)
    .reduce((sum, expense) => sum + Number(expense.amount), 0);

  const categoryTotals = expenses
    .filter((expense) => expense.date.startsWith(currentMonth))
    .reduce((totals, expense) => {
      totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount);
      return totals;
    }, {});
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  const budgetCategories = Object.entries(budgets).filter(([, limit]) => Number(limit) > 0);
  const budgetRemaining = budgetCategories.length
    ? budgetCategories.reduce(
        (sum, [category, limit]) => sum - (categoryTotals[category] || 0) + Number(limit),
        0
      )
    : null;

  const insightText = monthlyExpense === 0
    ? "Add your first expense this month to see a personalized spending summary."
    : `${topCategory ? `${topCategory[0]} is your highest-spending category at ${formatCurrency(topCategory[1])}.` : ""} ${
        todaysExpense > 0 ? `${formatCurrency(todaysExpense)} was spent today.` : "No expenses were recorded today."
      }`;

  return (
    <div className="space-y-6">
      <DashboardHeader userName={user?.name} onAddExpense={openAddExpense} />

      <SummaryGrid
        savings={savings}
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        monthlyExpense={monthlyExpense}
        budgetRemaining={budgetRemaining}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
        <AnalyticsCard
          title="Income vs expense"
          subtitle="Current-month comparison"
        >
          <BarChartComponent mode="incomeExpense" />
        </AnalyticsCard>
        <AnalyticsCard
          title="Expenses by category"
          subtitle="All recorded transactions"
        >
          <PieChartComponent />
        </AnalyticsCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
        <AnalyticsCard
          title="Monthly spending trend"
          subtitle="Last six months"
        >
          <LineChartComponent />
        </AnalyticsCard>
        <AnalyticsCard
          title="Weekly spending"
          subtitle="Last seven days"
        >
          <BarChartComponent mode="weekly" />
        </AnalyticsCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
        <RecentTransactions
          expenses={expenses}
          isLoading={isLoading}
          onEdit={editExpense}
          onAddExpense={openAddExpense}
          onDelete={deleteExpense}
        />
        <div className="space-y-6">
          <BudgetOverview budgets={budgets} expenses={expenses} />
          <QuickActions onAddExpense={openAddExpense} />
        </div>
      </div>

      <section className="rounded-3xl bg-gradient-to-r from-brand-indigo to-brand-purple p-6 text-white shadow-xl shadow-indigo-200/40 dark:shadow-none">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-100">Financial insight</p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-white/90">{insightText}</p>
      </section>
    </div>
  );
}
