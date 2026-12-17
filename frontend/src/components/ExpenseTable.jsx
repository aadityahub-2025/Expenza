import toast from "react-hot-toast";
import { LuArrowDownRight, LuPencil, LuTrash2 } from "react-icons/lu";
import { useExpense } from "../context/ExpenseContext";
import { formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";
import Illustration from "./Illustration";
import CategoryIcon from "./CategoryIcon";
import Badge from "./ui/Badge";

export default function ExpenseTable({ onEdit, onAddExpense, items }) {
  const { expenses, deleteExpense, isLoading } = useExpense();
  const displayExpenses = items ?? expenses;

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      toast.success("Expense deleted.");
    } catch (error) {
      toast.error(error.message || "Failed to delete expense.");
    }
  };

  if (isLoading) return <Loader rows={4} />;

  if (displayExpenses.length === 0) {
    return (
      <div className="py-10 text-center">
        <Illustration
          name="empty-transactions"
          alt="Empty wallet with a magnifying glass"
          className="mx-auto w-full max-w-xs rounded-xl"
        />
        <p className="mt-3 text-sm text-[#64748B] dark:text-[#9CA3AF]">
          No transactions found.
        </p>
        {onAddExpense && (
          <button
            type="button"
            onClick={onAddExpense}
            className="fintech-btn-primary mt-4 px-5 py-2 text-xs"
          >
            Add your first expense
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Mobile card list (< sm) */}
      <div className="space-y-2.5 sm:hidden">
        {displayExpenses.map((expense) => (
          <div
            key={expense.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <CategoryIcon category={expense.category} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
                  {expense.title}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF]">
                  {expense.category} · {expense.date}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1.5">
              <span className="text-sm font-semibold tabular-nums text-[#DC2626] dark:text-[#F87171]">
                -{formatCurrency(expense.amount)}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onEdit?.(expense)}
                  aria-label={`Edit ${expense.title}`}
                  className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#64748B] dark:border-white/[0.08] dark:text-[#9CA3AF]"
                >
                  <LuPencil className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(expense.id)}
                  aria-label={`Delete ${expense.title}`}
                  className="rounded-lg border border-[#E2E8F0] p-1.5 text-[#DC2626] dark:border-white/[0.08] dark:text-[#F87171]"
                >
                  <LuTrash2 className="text-xs" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop/Tablet table (>= sm) */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:border-white/[0.08] dark:text-[#9CA3AF]">
              <th className="py-3 pr-3">Title</th>
              <th className="py-3 pr-3">Category</th>
              <th className="py-3 pr-3">Type</th>
              <th className="py-3 pr-3">Amount</th>
              <th className="py-3 pr-3">Date</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-sm dark:divide-white/[0.06]">
            {displayExpenses.map((expense) => (
              <tr
                key={expense.id}
                className="transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03]"
              >
                <td className="py-3.5 pr-3 font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
                  {expense.title}
                </td>
                <td className="py-3.5 pr-3">
                  <span className="inline-flex items-center gap-2 text-[#0F172A] dark:text-[#F9FAFB]">
                    <CategoryIcon category={expense.category} className="p-1.5 text-xs" />
                    <span>{expense.category}</span>
                  </span>
                </td>
                <td className="py-3.5 pr-3">
                  <Badge tone="expense">
                    <LuArrowDownRight className="text-[11px]" />
                    Expense
                  </Badge>
                </td>
                <td className="py-3.5 pr-3 font-semibold tabular-nums text-[#DC2626] dark:text-[#F87171]">
                  -{formatCurrency(expense.amount)}
                </td>
                <td className="py-3.5 pr-3 text-xs tabular-nums text-[#64748B] dark:text-[#9CA3AF]">
                  {expense.date}
                </td>
                <td className="py-3.5">
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit?.(expense)}
                      className="rounded-lg p-2 text-[#64748B] transition hover:bg-emerald-500/10 hover:text-[#059669] dark:text-[#9CA3AF] dark:hover:text-[#34D399]"
                      aria-label={`Edit ${expense.title}`}
                    >
                      <LuPencil className="text-sm" />
                    </button>
                    <button
                      type="button"
                      className="rounded-lg p-2 text-[#64748B] transition hover:bg-red-500/10 hover:text-[#DC2626] dark:text-[#9CA3AF] dark:hover:text-[#F87171]"
                      onClick={() => handleDelete(expense.id)}
                      aria-label={`Delete ${expense.title}`}
                    >
                      <LuTrash2 className="text-sm" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
