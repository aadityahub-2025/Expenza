import { useMemo } from "react";
import {
  LuCircleCheck,
  LuLightbulb,
  LuSparkles,
  LuTriangleAlert,
} from "react-icons/lu";
import { useExpense } from "../context/ExpenseContext";
import { getCategoryMeta } from "../utils/categories";
import { getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";
import BentoCard from "../components/ui/BentoCard";
import Badge from "../components/ui/Badge";
import Illustration from "../components/Illustration";

export default function AIInsights() {
  const { expenses, budgets, savings, totalIncome } = useExpense();

  const { insights, spentByType } = useMemo(() => {
    const currentMonth = getLocalMonthString();
    const monthlyExpenses = expenses.filter((expense) =>
      expense.date.startsWith(currentMonth)
    );

    const typeTotals = monthlyExpenses.reduce(
      (totals, expense) => {
        const type = getCategoryMeta(expense.category).type;
        totals[type] = (totals[type] || 0) + Number(expense.amount);
        return totals;
      },
      { needs: 0, wants: 0, other: 0 }
    );

    if (monthlyExpenses.length === 0) {
      return {
        spentByType: typeTotals,
        insights: [
          {
            type: "info",
            text: "Add your first expense this month to see personalized insights.",
            icon: <LuLightbulb />,
          },
        ],
      };
    }

    const categoryTotals = monthlyExpenses.reduce((totals, expense) => {
      totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount);
      return totals;
    }, {});
    const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

    const result = [
      {
        type: "warning",
        text: `${highestCategory[0]} is your highest-spending category at ${formatCurrency(highestCategory[1])}.`,
        icon: <LuTriangleAlert />,
      },
    ];

    if (totalIncome > 0) {
      const needsTarget = totalIncome * 0.5;
      const wantsTarget = totalIncome * 0.3;
      const savingsTarget = totalIncome * 0.2;

      if (typeTotals.needs > needsTarget) {
        result.push({
          type: "warning",
          text: `Needs spending is ${formatCurrency(typeTotals.needs)} against a recommended ${formatCurrency(needsTarget)}.`,
          icon: <LuTriangleAlert />,
        });
      }
      if (typeTotals.wants > wantsTarget) {
        result.push({
          type: "danger",
          text: `Wants spending is ${formatCurrency(typeTotals.wants)} against a recommended ${formatCurrency(wantsTarget)}.`,
          icon: <LuTriangleAlert />,
        });
      }
      result.push({
        type: savings >= savingsTarget ? "success" : "info",
        text:
          savings >= savingsTarget
            ? `Your current savings of ${formatCurrency(savings)} meet the 20% target.`
            : `You are ${formatCurrency(Math.max(0, savingsTarget - savings))} short of the 20% savings target.`,
        icon: savings >= savingsTarget ? <LuCircleCheck /> : <LuLightbulb />,
      });
    }

    Object.entries(budgets).forEach(([category, limit]) => {
      const numericLimit = Number(limit);
      const spent = categoryTotals[category] || 0;
      if (numericLimit > 0 && spent > numericLimit) {
        result.push({
          type: "danger",
          text: `${category} is over budget by ${formatCurrency(spent - numericLimit)}.`,
          icon: <LuTriangleAlert />,
        });
      }
    });

    return { insights: result, spentByType: typeTotals };
  }, [budgets, expenses, savings, totalIncome]);

  const ruleRows = [
    { label: "Needs (50%)", spent: spentByType.needs, target: totalIncome * 0.5, barClass: "bg-[#10B981]" },
    { label: "Wants (30%)", spent: spentByType.wants, target: totalIncome * 0.3, barClass: "bg-[#FBBF24]" },
    { label: "Savings (20%)", spent: Math.max(0, savings), target: totalIncome * 0.2, barClass: "bg-[#22C55E]" },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      <BentoCard variant="featured" className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/15 text-lg text-[#059669] dark:text-[#34D399]">
              <LuSparkles />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-[#0F172A] dark:text-[#F9FAFB] sm:text-2xl">
                  AI Insights
                </h1>
                <Badge tone="emerald">50/30/20 Engine</Badge>
              </div>
              <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF] sm:text-sm">
                Actionable financial guidance from this month&apos;s actual activity.
              </p>
            </div>
          </div>
        </div>

        {totalIncome > 0 && (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {ruleRows.map((row) => {
              const pct = row.target > 0 ? Math.min(100, Math.round((row.spent / row.target) * 100)) : 0;
              return (
                <div
                  key={row.label}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-white/[0.03]"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
                    <span>{row.label}</span>
                    <span className="tabular-nums">{pct}%</span>
                  </div>
                  <p className="mt-1 text-xs tabular-nums text-[#64748B] dark:text-[#9CA3AF]">
                    {formatCurrency(row.spent)} / {formatCurrency(row.target)}
                  </p>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
                    <div
                      className={`h-full rounded-full ${row.barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </BentoCard>

      <div className="space-y-3">
        {insights.length === 1 && insights[0].type === "info" && (
          <Illustration
            name="empty-insights"
            alt="A friendly AI lightbulb robot"
            className="mx-auto w-full max-w-xs rounded-xl"
          />
        )}

        {insights.map((insight, index) => {
          const styles = {
            danger:
              "border-red-500/25 bg-red-500/10 text-[#DC2626] dark:text-[#F87171]",
            warning:
              "border-amber-500/25 bg-amber-500/10 text-[#D97706] dark:text-[#FBBF24]",
            success:
              "border-emerald-500/25 bg-emerald-500/10 text-[#059669] dark:text-[#34D399]",
            info:
              "border-[#E2E8F0] bg-white text-[#0F172A] dark:border-white/[0.08] dark:bg-[#151D2B] dark:text-[#F9FAFB]",
          }[insight.type];

          return (
            <div
              key={index}
              className={`${styles} flex items-start gap-3.5 rounded-2xl border p-4 sm:p-5`}
            >
              <div className="mt-0.5 text-lg">{insight.icon}</div>
              <div>
                <h3 className="text-sm font-semibold">Insight #{index + 1}</h3>
                <p className="mt-1 text-sm opacity-90">{insight.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
