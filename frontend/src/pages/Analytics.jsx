import { useMemo, useState } from "react";
import { useExpense } from "../context/ExpenseContext";
import BentoCard from "../components/ui/BentoCard";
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
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#0F172A] dark:text-[#F9FAFB] sm:text-2xl">
            Analytics &amp; Reports
          </h1>
          <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF] sm:text-sm">
            Spending patterns, category splits, and cash-flow curves.
          </p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-[#E2E8F0] bg-white p-1 dark:border-white/[0.08] dark:bg-[#151D2B] sm:self-auto">
          {["Monthly", "Yearly", "Category"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === tab
                  ? "bg-[#059669] text-white dark:bg-[#10B981] dark:text-[#042117]"
                  : "text-[#64748B] hover:text-[#0F172A] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 md:grid-cols-3">
        <BentoCard className="p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
            Monthly Income
          </p>
          <h3 className="mt-1.5 text-2xl font-bold tabular-nums text-[#16A34A] dark:text-[#22C55E]">
            {formatCurrency(totalIncome)}
          </h3>
        </BentoCard>

        <BentoCard className="p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
            {activeTab} Expenses
          </p>
          <h3 className="mt-1.5 text-2xl font-bold tabular-nums text-[#DC2626] dark:text-[#F87171]">
            {formatCurrency(activeTab === "Monthly" ? monthlyExpense : activeSpendTotal)}
          </h3>
        </BentoCard>

        <BentoCard className="p-5">
          <p className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
            All-Time Expenses
          </p>
          <h3 className="mt-1.5 text-2xl font-bold tabular-nums text-[#0F172A] dark:text-[#F9FAFB]">
            {formatCurrency(totalExpense)}
          </h3>
        </BentoCard>
      </div>

      {activeTab === "Category" ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <AnalyticsCard title="Category Distribution" subtitle="All recorded expenses">
            <PieChartComponent items={filteredExpenses} />
          </AnalyticsCard>
          <AnalyticsCard title="Weekly Spending" subtitle="Last 7 local days">
            <BarChartComponent mode="weekly" items={expenses} />
          </AnalyticsCard>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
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
            subtitle="6-month cash flow comparison"
            className="lg:col-span-2"
          >
            <AreaChartComponent monthsCount={6} />
          </AnalyticsCard>
        </div>
      )}
    </div>
  );
}
