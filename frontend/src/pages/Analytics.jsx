import { useMemo, useState } from "react";
import { useExpense } from "../context/ExpenseContext";
import BarChartComponent from "../components/BarChartComponent";
import PieChartComponent from "../components/PieChartComponent";
import AreaChartComponent from "../components/AreaChartComponent";
import AnalyticsCard from "../components/dashboard/AnalyticsCard";
import { getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";

export default function Analytics() {
  const [activeTab, setActiveTab] = useState("Monthly");
  const { expenses, totalIncome, totalExpense, monthlyExpense } = useExpense();

  const currentMonth = getLocalMonthString();
  const currentYear = String(new Date().getFullYear());

  const filteredExpenses = useMemo(() => {
    if (activeTab === "Monthly") {
      return expenses.filter((e) => e.date.startsWith(currentMonth));
    }
    if (activeTab === "Yearly") {
      return expenses.filter((e) => e.date.startsWith(currentYear));
    }
    return expenses;
  }, [activeTab, currentMonth, currentYear, expenses]);

  const activeSpendTotal = filteredExpenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Analytics &amp; Reports
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Deep-dive into your spending patterns and cash flow.
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-slate-200/80 bg-white/70 p-1 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.06]">
          {["Monthly", "Yearly", "Category"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === tab
                  ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-[0_6px_18px_rgba(124,58,237,0.35)]"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Monthly Income
          </p>
          <h3 className="mt-2 text-2xl font-bold text-emerald-500">
            {formatCurrency(totalIncome)}
          </h3>
        </div>

        <div className="glass-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {activeTab} Expenses
          </p>
          <h3 className="mt-2 text-2xl font-bold text-rose-500 dark:text-pink-400">
            {formatCurrency(activeTab === "Monthly" ? monthlyExpense : activeSpendTotal)}
          </h3>
        </div>

        <div className="glass-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            All-Time Expenses
          </p>
          <h3 className="mt-2 text-2xl font-bold text-violet-600 dark:text-violet-300">
            {formatCurrency(totalExpense)}
          </h3>
        </div>
      </div>

      {activeTab === "Category" ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <AnalyticsCard title="Category Distribution" subtitle="All recorded expenses">
            <PieChartComponent items={filteredExpenses} />
          </AnalyticsCard>
          <AnalyticsCard title="Weekly Spending" subtitle="Last 7 local days">
            <BarChartComponent mode="weekly" items={expenses} />
          </AnalyticsCard>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          <AnalyticsCard
            title={activeTab === "Monthly" ? "Weekly Spending" : "Monthly Breakdown"}
            subtitle={
              activeTab === "Monthly"
                ? `Last 7 days · ${filteredExpenses.length} transactions this month`
                : `${currentYear} · ${filteredExpenses.length} transactions this year`
            }
          >
            <BarChartComponent
              mode={activeTab === "Monthly" ? "weekly" : "monthly"}
              items={filteredExpenses}
            />
          </AnalyticsCard>

          <AnalyticsCard
            title="Category Breakdown"
            subtitle={`${activeTab} spending share`}
          >
            <PieChartComponent items={filteredExpenses} />
          </AnalyticsCard>

          <AnalyticsCard
            title="Income vs Expenses Curve"
            subtitle="6-month smooth cash flow trend"
            className="lg:col-span-2"
          >
            <AreaChartComponent monthsCount={6} />
          </AnalyticsCard>
        </div>
      )}
    </div>
  );
}
