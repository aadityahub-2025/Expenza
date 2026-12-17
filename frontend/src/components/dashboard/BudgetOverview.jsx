import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCircleCheck,
  LuTarget,
  LuTriangleAlert,
} from "react-icons/lu";
import BentoCard from "../ui/BentoCard";
import { formatCurrency } from "../../utils/formatCurrency";
import { getLocalMonthString } from "../../utils/date";

export default function BudgetOverview({ budgets, expenses, className = "" }) {
  const currentMonth = getLocalMonthString();
  const monthlyExpenses = expenses.filter((expense) =>
    expense.date.startsWith(currentMonth)
  );

  const budgetedEntries = Object.entries(budgets).filter(
    ([, limit]) => Number(limit) > 0
  );

  const totalLimit = budgetedEntries.reduce(
    (sum, [, limit]) => sum + Number(limit),
    0
  );

  const categoryRows = budgetedEntries.map(([category, limit]) => {
    const spent = monthlyExpenses
      .filter((expense) => expense.category === category)
      .reduce((catSum, expense) => catSum + Number(expense.amount), 0);
    const numLimit = Number(limit);
    const pct = numLimit > 0 ? Math.min(100, Math.round((spent / numLimit) * 100)) : 0;
    return { category, limit: numLimit, spent, pct, over: spent > numLimit };
  });

  const totalSpentInBudgeted = categoryRows.reduce((sum, r) => sum + r.spent, 0);
  const remaining = totalLimit - totalSpentInBudgeted;
  const rawPercent =
    totalLimit > 0 ? Math.round((totalSpentInBudgeted / totalLimit) * 100) : 0;
  const barPercent = Math.min(rawPercent, 100);
  const isOver = totalLimit > 0 && totalSpentInBudgeted > totalLimit;
  const isWarning = !isOver && rawPercent >= 85;

  return (
    <BentoCard className={`flex flex-col justify-between p-5 sm:p-6 ${className}`}>
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#059669] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#34D399]">
              <LuTarget />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB] sm:text-base">
                Budget Overview
              </h2>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                This month&apos;s category limits
              </p>
            </div>
          </div>

          <Link
            to="/dashboard/budget"
            className="text-xs font-semibold text-[#059669] hover:underline dark:text-[#34D399]"
          >
            Manage
          </Link>
        </div>

        {budgetedEntries.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] p-5 text-center dark:border-white/[0.08] dark:bg-white/[0.02]">
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              No monthly category budgets configured yet.
            </p>
            <Link
              to="/dashboard/budget"
              className="fintech-btn-primary mt-3 px-4 py-2 text-xs"
            >
              Set Budget Limits <LuArrowRight className="text-xs" />
            </Link>
          </div>
        ) : (
          <>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                <span className="text-lg font-bold tabular-nums text-[#0F172A] dark:text-[#F9FAFB]">
                  {formatCurrency(totalSpentInBudgeted)}
                </span>{" "}
                of {formatCurrency(totalLimit)}
              </p>
              <span
                className={`text-xs font-bold tabular-nums ${
                  isOver
                    ? "text-[#DC2626] dark:text-[#F87171]"
                    : isWarning
                      ? "text-[#D97706] dark:text-[#FBBF24]"
                      : "text-[#059669] dark:text-[#34D399]"
                }`}
              >
                {rawPercent}% used
              </span>
            </div>

            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isOver
                    ? "bg-[#F87171]"
                    : isWarning
                      ? "bg-[#FBBF24]"
                      : "bg-[#10B981]"
                }`}
                style={{ width: `${barPercent}%` }}
              />
            </div>

            <div className="mt-4 space-y-3">
              {categoryRows.slice(0, 3).map((row) => (
                <div key={row.category}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#0F172A] dark:text-[#F9FAFB]">
                      {row.category}
                    </span>
                    <span className="tabular-nums text-[#64748B] dark:text-[#9CA3AF]">
                      {formatCurrency(row.spent)} / {formatCurrency(row.limit)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
                    <div
                      className={`h-full rounded-full ${
                        row.over ? "bg-[#F87171]" : "bg-[#10B981]"
                      }`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {budgetedEntries.length > 0 && (
        <div
          className={`mt-4 flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
            isOver
              ? "border-red-500/25 bg-red-500/10 text-[#DC2626] dark:text-[#F87171]"
              : isWarning
                ? "border-amber-500/25 bg-amber-500/10 text-[#D97706] dark:text-[#FBBF24]"
                : "border-emerald-500/25 bg-emerald-500/10 text-[#059669] dark:text-[#34D399]"
          }`}
        >
          <span className="flex items-center gap-1.5">
            {isOver || isWarning ? (
              <LuTriangleAlert className="shrink-0" />
            ) : (
              <LuCircleCheck className="shrink-0" />
            )}
            <span>
              {isOver
                ? `Over by ${formatCurrency(Math.abs(remaining))}`
                : `${formatCurrency(remaining)} remaining`}
            </span>
          </span>
        </div>
      )}
    </BentoCard>
  );
}
