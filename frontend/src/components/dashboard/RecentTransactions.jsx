import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FaArrowRight, FaEdit, FaListUl, FaTrash } from "react-icons/fa";
import CategoryIcon from "../CategoryIcon";
import Loader from "../Loader";
import Illustration from "../Illustration";
import { formatCurrency } from "../../utils/formatCurrency";

const formatShortDate = (dateStr) => {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export default function RecentTransactions({
  expenses,
  isLoading,
  onEdit,
  onAddExpense,
  onDelete,
}) {
  const recentExpenses = expenses.slice(0, 4);

  const handleDelete = async (id) => {
    try {
      await onDelete(id);
      toast.success("Expense deleted.");
    } catch (error) {
      toast.error(error.message || "Failed to delete expense.");
    }
  };

  return (
    <section className="glass-card flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-500/15 text-xs text-violet-600 dark:border-white/15 dark:bg-white/10 dark:text-violet-300">
              <FaListUl />
            </span>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Recent Transactions
            </h2>
          </div>

          <Link
            to="/dashboard/transactions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 transition hover:text-violet-500 dark:text-slate-300 dark:hover:text-white"
          >
            View All <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

        {isLoading ? (
          <Loader rows={3} />
        ) : recentExpenses.length === 0 ? (
          <div className="py-4 text-center">
            <Illustration
              name="empty-transactions"
              alt="Empty wallet with a magnifying glass"
              className="mx-auto w-full max-w-[180px] rounded-2xl opacity-90"
            />
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              No transactions recorded yet.
            </p>
            <button
              type="button"
              onClick={onAddExpense}
              className="mt-2 text-xs font-semibold text-violet-600 hover:underline dark:text-violet-300"
            >
              Add your first expense
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {recentExpenses.map((expense) => (
              <div
                key={expense.id}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200/60 bg-white/60 p-3 transition hover:border-violet-300/50 hover:bg-white dark:border-white/[0.07] dark:bg-white/[0.04] dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
              >
                <CategoryIcon category={expense.category} />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {expense.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {expense.category} · {formatShortDate(expense.date)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-rose-500 dark:text-pink-400">
                    - {formatCurrency(expense.amount)}
                  </p>

                  <div className="hidden items-center gap-1 opacity-0 transition group-hover:opacity-100 sm:flex">
                    <button
                      type="button"
                      onClick={() => onEdit(expense)}
                      aria-label={`Edit ${expense.title}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-violet-500/15 hover:text-violet-500 dark:hover:text-violet-300"
                    >
                      <FaEdit className="text-xs" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(expense.id)}
                      aria-label={`Delete ${expense.title}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-500"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
