import { Link } from "react-router-dom";
import { FaArrowRight, FaBullseye, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import { formatCurrency } from "../../utils/formatCurrency";
import { getLocalMonthString } from "../../utils/date";

export default function BudgetOverview({ budgets, expenses }) {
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

  const totalSpentInBudgeted = budgetedEntries.reduce((sum, [category]) => {
    const categorySpent = monthlyExpenses
      .filter((expense) => expense.category === category)
      .reduce((catSum, expense) => catSum + Number(expense.amount), 0);
    return sum + categorySpent;
  }, 0);

  const rawPercent =
    totalLimit > 0 ? Math.round((totalSpentInBudgeted / totalLimit) * 100) : 0;
  const barPercent = Math.min(rawPercent, 100);
  const isOver = totalLimit > 0 && totalSpentInBudgeted > totalLimit;

  return (
    <section className="glass-card flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-500/15 text-xs text-violet-600 dark:border-white/15 dark:bg-white/10 dark:text-violet-300">
              <FaBullseye />
            </span>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              This Month&apos;s Budget
            </h2>
          </div>

          <Link
            to="/dashboard/budget"
            className="text-xs font-semibold text-violet-600 hover:underline dark:text-violet-300"
          >
            Manage
          </Link>
        </div>

        {budgetedEntries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300/70 bg-slate-50/60 p-4 text-center dark:border-white/15 dark:bg-white/[0.03]">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No monthly category budgets set yet.
            </p>
            <Link
              to="/dashboard/budget"
              className="glass-btn-primary mt-3 px-4 py-2 text-xs"
            >
              Set Budget Limits <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <p className="text-sm text-slate-500 dark:text-slate-300">
                <span className="text-xl font-bold text-slate-900 dark:text-white">
                  {formatCurrency(totalSpentInBudgeted)}
                </span>{" "}
                of {formatCurrency(totalLimit)}
              </p>
              <span
                className={`text-xs font-bold ${
                  isOver
                    ? "text-rose-500 dark:text-pink-400"
                    : "text-violet-600 dark:text-violet-300"
                }`}
              >
                {rawPercent}%
              </span>
            </div>

            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isOver
                    ? "bg-gradient-to-r from-rose-500 to-pink-500 shadow-[0_0_14px_rgba(244,63,94,0.5)]"
                    : "bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-400 shadow-[0_0_14px_rgba(139,92,246,0.5)]"
                }`}
                style={{ width: `${barPercent}%` }}
              />
            </div>

            <div className="mt-4 space-y-2">
              {budgetedEntries.slice(0, 2).map(([category, limit]) => {
                const spent = monthlyExpenses
                  .filter((e) => e.category === category)
                  .reduce((sum, e) => sum + Number(e.amount), 0);
                return (
                  <div
                    key={category}
                    className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300/85"
                  >
                    <span>{category}</span>
                    <span className="font-medium">
                      {formatCurrency(spent)} / {formatCurrency(limit)}
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {budgetedEntries.length > 0 && (
        <div
          className={`mt-4 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium ${
            isOver
              ? "bg-rose-500/15 text-rose-600 dark:text-rose-300"
              : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
          }`}
        >
          {isOver ? (
            <>
              <FaExclamationTriangle className="shrink-0" />
              <span>
                Over budget by {formatCurrency(totalSpentInBudgeted - totalLimit)}.
              </span>
            </>
          ) : (
            <>
              <FaCheckCircle className="shrink-0" />
              <span>On track! You&apos;re within your budget.</span>
            </>
          )}
        </div>
      )}
    </section>
  );
}
