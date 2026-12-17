import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  LuArrowDownRight,
  LuArrowLeftRight,
  LuArrowRight,
  LuPencil,
  LuTrash2,
} from "react-icons/lu";
import BentoCard from "../ui/BentoCard";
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
  className = "",
}) {
  const recentExpenses = expenses.slice(0, 5);

  const handleDelete = async (id) => {
    try {
      await onDelete(id);
      toast.success("Expense deleted.");
    } catch (error) {
      toast.error(error.message || "Failed to delete expense.");
    }
  };

  return (
    <BentoCard className={`flex flex-col justify-between p-5 sm:p-6 ${className}`}>
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#059669] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#34D399]">
              <LuArrowLeftRight />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB] sm:text-base">
                Recent Transactions
              </h2>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                Latest recorded activity
              </p>
            </div>
          </div>

          <Link
            to="/dashboard/transactions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] transition hover:underline dark:text-[#34D399]"
          >
            View All <LuArrowRight className="text-xs" />
          </Link>
        </div>

        {isLoading ? (
          <Loader rows={3} />
        ) : recentExpenses.length === 0 ? (
          <div className="py-4 text-center">
            <Illustration
              name="empty-transactions"
              alt="Empty wallet with a magnifying glass"
              className="mx-auto w-full max-w-[180px] rounded-xl opacity-90"
            />
            <p className="mt-3 text-xs text-[#64748B] dark:text-[#9CA3AF]">
              No transactions recorded yet.
            </p>
            <button
              type="button"
              onClick={onAddExpense}
              className="mt-2 text-xs font-semibold text-[#059669] hover:underline dark:text-[#34D399]"
            >
              Add your first expense
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E2E8F0] dark:divide-white/[0.06]">
            {recentExpenses.map((expense) => (
              <div
                key={expense.id}
                className="group flex items-center gap-3 py-3 transition-colors first:pt-1 last:pb-1"
              >
                <CategoryIcon category={expense.category} />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
                    {expense.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF]">
                    {expense.category} · {formatShortDate(expense.date)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-sm font-semibold tabular-nums text-[#DC2626] dark:text-[#F87171]">
                    <LuArrowDownRight className="text-xs" />
                    -{formatCurrency(expense.amount)}
                  </span>

                  <div className="flex items-center gap-1 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => onEdit(expense)}
                      aria-label={`Edit ${expense.title}`}
                      className="rounded-lg p-1.5 text-[#64748B] transition hover:bg-emerald-500/10 hover:text-[#059669] dark:text-[#9CA3AF] dark:hover:text-[#34D399]"
                    >
                      <LuPencil className="text-xs" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(expense.id)}
                      aria-label={`Delete ${expense.title}`}
                      className="rounded-lg p-1.5 text-[#64748B] transition hover:bg-red-500/10 hover:text-[#DC2626] dark:text-[#9CA3AF] dark:hover:text-[#F87171]"
                    >
                      <LuTrash2 className="text-xs" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </BentoCard>
  );
}
