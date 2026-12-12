import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { formatCurrency } from "../../utils/formatCurrency";
import { getCategoryMeta } from "../../utils/categories";
import CategoryIcon from "../CategoryIcon";

export default function BudgetOverview({ budgets, expenses }) {
  const budgetRows = Object.entries(budgets)
    .filter(([, limit]) => Number(limit) > 0)
    .map(([category, limit]) => {
      const spent = expenses
        .filter((expense) => expense.category === category)
        .reduce((sum, expense) => sum + Number(expense.amount), 0);
      const numericLimit = Number(limit);
      return {
        category,
        limit: numericLimit,
        spent,
        remaining: numericLimit - spent,
        progress: Math.min((spent / numericLimit) * 100, 100),
        over: spent > numericLimit,
      };
    })
    .slice(0, 4);

  return (
    <section className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-brand-card sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-slate-900 dark:text-white">Budget overview</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Current category limits</p>
        </div>
        <Link
          to="/dashboard/budget"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-indigo"
        >
          Manage <FaArrowRight className="text-xs" />
        </Link>
      </div>

      {budgetRows.length === 0 ? (
        <div className="rounded-2xl bg-slate-50 p-6 text-center dark:bg-slate-800/50">
          <p className="text-sm text-slate-500 dark:text-slate-400">No budgets have been set yet.</p>
          <Link to="/dashboard/budget" className="mt-3 inline-block text-sm font-semibold text-brand-indigo">
            Set your first budget
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {budgetRows.map((budget) => (
            <div key={budget.category}>
              <div className="flex items-center gap-3">
                <CategoryIcon category={budget.category} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{budget.category}</p>
                    <p className={`text-xs font-semibold ${budget.over ? "text-rose-500" : "text-slate-500 dark:text-slate-400"}`}>
                      {formatCurrency(Math.abs(budget.remaining))} {budget.over ? "over" : "left"}
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {formatCurrency(budget.spent)} of {formatCurrency(budget.limit)}
                  </p>
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full ${budget.over ? "bg-rose-500" : "bg-brand-indigo"}`}
                  style={{ width: `${budget.progress}%`, backgroundColor: budget.over ? undefined : getCategoryMeta(budget.category).color }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
