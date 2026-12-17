import {
  LuArrowDownRight,
  LuArrowUpRight,
  LuPiggyBank,
  LuWallet,
} from "react-icons/lu";
import SummaryCard from "../SummaryCard";
import { formatCurrency } from "../../utils/formatCurrency";

const formatTrendPercent = (current, previous) => {
  if (!Number.isFinite(previous) || previous <= 0) return null;
  const pct = ((current - previous) / previous) * 100;
  return { pct, rounded: Math.abs(pct).toFixed(1) };
};

export default function SummaryGrid({
  savings,
  totalIncome,
  monthlyExpense,
  prevMonthExpense = 0,
}) {
  const prevSavings =
    totalIncome > 0 && prevMonthExpense > 0 ? totalIncome - prevMonthExpense : 0;
  const balanceDiff = formatTrendPercent(savings, Math.abs(prevSavings));
  const expenseDiff = formatTrendPercent(monthlyExpense, prevMonthExpense);
  const savingsRate =
    totalIncome > 0 ? Math.round((savings / totalIncome) * 100) : null;
  const spendRatio =
    totalIncome > 0
      ? Math.min(100, Math.round((monthlyExpense / totalIncome) * 100))
      : 0;

  return (
    <section
      aria-label="Financial summary"
      className="grid grid-cols-1 gap-4 xl:grid-cols-12"
    >
      {/* Hero Bento Card: Total Balance */}
      <SummaryCard
        title="Total Balance"
        numericValue={savings}
        formatValue={formatCurrency}
        featured
        className="xl:col-span-5"
        icon={<LuWallet />}
        iconClassName="border-emerald-500/25 bg-emerald-500/15 text-[#059669] dark:text-[#34D399]"
        trend={
          balanceDiff
            ? {
                icon:
                  balanceDiff.pct >= 0 ? (
                    <LuArrowUpRight className="text-sm" />
                  ) : (
                    <LuArrowDownRight className="text-sm" />
                  ),
                label: `${balanceDiff.pct >= 0 ? "+" : "-"}${balanceDiff.rounded}% vs last month`,
                colorClass:
                  balanceDiff.pct >= 0
                    ? "text-[#16A34A] dark:text-[#22C55E]"
                    : "text-[#DC2626] dark:text-[#F87171]",
              }
            : {
                label:
                  savingsRate !== null
                    ? `${savingsRate}% of monthly income retained`
                    : "Monthly income minus current expenses",
                colorClass:
                  savings >= 0
                    ? "text-[#059669] dark:text-[#34D399]"
                    : "text-[#DC2626] dark:text-[#F87171]",
              }
        }
        footer={
          <div className="mt-4 border-t border-[#E2E8F0] pt-3 dark:border-white/[0.08]">
            <div className="flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#9CA3AF]">
              <span>Monthly income utilized</span>
              <span className="font-semibold tabular-nums text-[#0F172A] dark:text-[#F9FAFB]">
                {totalIncome > 0 ? `${spendRatio}%` : "No income set"}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  spendRatio > 90
                    ? "bg-[#F87171]"
                    : spendRatio > 75
                      ? "bg-[#FBBF24]"
                      : "bg-[#10B981]"
                }`}
                style={{ width: `${spendRatio}%` }}
              />
            </div>
          </div>
        }
      />

      {/* 3 Secondary KPI Cards in Bento Cluster */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 xl:col-span-7">
        <SummaryCard
          title="Total Income"
          numericValue={totalIncome}
          formatValue={formatCurrency}
          valueColor="text-[#16A34A] dark:text-[#22C55E]"
          icon={<LuArrowUpRight />}
          iconClassName="border-green-500/20 bg-green-500/10 text-[#16A34A] dark:text-[#22C55E]"
          delay={0.04}
          trend={{
            label: totalIncome > 0 ? "Monthly baseline" : "Set in Profile",
            colorClass: "text-[#64748B] dark:text-[#9CA3AF]",
          }}
        />

        <SummaryCard
          title="Total Expenses"
          numericValue={monthlyExpense}
          formatValue={formatCurrency}
          valueColor="text-[#DC2626] dark:text-[#F87171]"
          icon={<LuArrowDownRight />}
          iconClassName="border-red-500/20 bg-red-500/10 text-[#DC2626] dark:text-[#F87171]"
          delay={0.08}
          trend={
            expenseDiff
              ? {
                  icon:
                    expenseDiff.pct >= 0 ? (
                      <LuArrowUpRight className="text-sm" />
                    ) : (
                      <LuArrowDownRight className="text-sm" />
                    ),
                  label: `${expenseDiff.pct >= 0 ? "+" : "-"}${expenseDiff.rounded}% vs last mo`,
                  colorClass:
                    expenseDiff.pct > 0
                      ? "text-[#DC2626] dark:text-[#F87171]"
                      : "text-[#16A34A] dark:text-[#22C55E]",
                }
              : {
                  label: "This month's spend",
                  colorClass: "text-[#64748B] dark:text-[#9CA3AF]",
                }
          }
        />

        <SummaryCard
          title="Savings"
          numericValue={savings}
          formatValue={formatCurrency}
          icon={<LuPiggyBank />}
          iconClassName="border-emerald-500/20 bg-emerald-500/10 text-[#059669] dark:text-[#34D399]"
          delay={0.12}
          trend={{
            label:
              savingsRate !== null
                ? `${savingsRate}% savings rate`
                : "Add income to track",
            colorClass:
              savings >= 0
                ? "text-[#059669] dark:text-[#34D399]"
                : "text-[#DC2626] dark:text-[#F87171]",
          }}
        />
      </div>
    </section>
  );
}
