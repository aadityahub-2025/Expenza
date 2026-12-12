import { Link } from "react-router-dom";
import { FaArrowRight, FaEdit, FaTrash } from "react-icons/fa";
import CategoryIcon from "../CategoryIcon";
import Loader from "../Loader";
import Illustration from "../Illustration";
import { formatCurrency } from "../../utils/formatCurrency";

export default function RecentTransactions({
  expenses,
  isLoading,
  onEdit,
  onAddExpense,
  onDelete,
}) {
  const recentExpenses = expenses.slice(0, 5);

  return (
    <section className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-brand-card sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-slate-900 dark:text-white">Recent transactions</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your latest recorded expenses</p>
        </div>
        <Link
          to="/dashboard/transactions"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-indigo hover:text-indigo-700"
        >
          View all <FaArrowRight className="text-xs" />
        </Link>
      </div>

      {isLoading ? (
        <Loader rows={4} />
      ) : recentExpenses.length === 0 ? (
        <div className="py-5 text-center">
          <Illustration
            name="empty-transactions"
            alt="Empty wallet with a magnifying glass"
            className="mx-auto w-full max-w-xs rounded-2xl"
          />
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">No transactions yet.</p>
          <button type="button" onClick={onAddExpense} className="mt-3 text-sm font-semibold text-brand-indigo">
            Add your first expense
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {recentExpenses.map((expense) => (
            <div key={expense.id} className="flex items-center gap-3 py-4 first:pt-0 last:pb-0">
              <CategoryIcon category={expense.category} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{expense.title}</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {expense.category} · {expense.date}
                </p>
              </div>
              <p className="text-sm font-bold text-rose-500">-{formatCurrency(expense.amount)}</p>
              <div className="hidden gap-1 sm:flex">
                <button
                  type="button"
                  onClick={() => onEdit(expense)}
                  aria-label={`Edit ${expense.title}`}
                  className="rounded-lg p-2 text-slate-400 hover:bg-indigo-50 hover:text-brand-indigo dark:hover:bg-indigo-500/10"
                >
                  <FaEdit />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(expense.id)}
                  aria-label={`Delete ${expense.title}`}
                  className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
