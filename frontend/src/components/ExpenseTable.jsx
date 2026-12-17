import toast from "react-hot-toast";
import { FaTrash, FaEdit } from "react-icons/fa";
import { useExpense } from "../context/ExpenseContext";
import { formatCurrency } from "../utils/formatCurrency";
import Loader from "./Loader";
import Illustration from "./Illustration";
import CategoryIcon from "./CategoryIcon";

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

  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200/70 text-[11px] uppercase tracking-wider text-slate-500 dark:border-white/10 dark:text-slate-400">
              <th className="py-3 font-semibold">Title</th>
              <th className="py-3 font-semibold">Category</th>
              <th className="py-3 font-semibold">Amount</th>
              <th className="py-3 font-semibold">Date</th>
              <th className="py-3 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/50 text-sm text-slate-700 dark:divide-white/[0.06] dark:text-slate-300">
            {displayExpenses.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-10 text-center text-slate-400">
                  <Illustration
                    name="empty-transactions"
                    alt="Empty wallet with a magnifying glass"
                    className="mx-auto w-full max-w-xs rounded-2xl"
                  />
                  <p className="mt-3 text-sm">No transactions found.</p>
                  {onAddExpense && (
                    <button
                      type="button"
                      onClick={onAddExpense}
                      className="glass-btn-primary mt-4 px-5 py-2 text-xs"
                    >
                      Add your first expense
                    </button>
                  )}
                </td>
              </tr>
            ) : (
              displayExpenses.map((expense) => (
                <tr
                  key={expense.id}
                  className="transition-colors hover:bg-slate-900/[0.03] dark:hover:bg-white/[0.04]"
                >
                  <td className="py-3.5 pr-3 font-semibold text-slate-900 dark:text-white">
                    {expense.title}
                  </td>
                  <td className="py-3.5 pr-3">
                    <span className="inline-flex items-center gap-2.5">
                      <CategoryIcon category={expense.category} className="p-1.5 text-sm" />
                      <span>{expense.category}</span>
                    </span>
                  </td>
                  <td className="py-3.5 pr-3 font-bold text-rose-500 dark:text-pink-400">
                    -{formatCurrency(expense.amount)}
                  </td>
                  <td className="py-3.5 pr-3 text-xs text-slate-500 dark:text-slate-400">
                    {expense.date}
                  </td>
                  <td className="py-3.5">
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit?.(expense)}
                        className="rounded-lg p-2 text-violet-500 transition hover:bg-violet-500/15 dark:text-violet-300"
                        aria-label={`Edit ${expense.title}`}
                      >
                        <FaEdit />
                      </button>
                      <button
                        type="button"
                        className="rounded-lg p-2 text-rose-500 transition hover:bg-rose-500/15 dark:text-pink-400"
                        onClick={() => handleDelete(expense.id)}
                        aria-label={`Delete ${expense.title}`}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
