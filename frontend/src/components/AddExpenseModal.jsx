import { useEffect, useState } from "react";
import { LuX } from "react-icons/lu";
import toast from "react-hot-toast";
import { useExpense } from "../context/ExpenseContext";
import { getLocalDateString } from "../utils/date";
import { CATEGORY_NAMES } from "../utils/categories";

export default function AddExpenseModal({ open, onClose, expense }) {
  const { addExpense, updateExpense } = useExpense();

  const [form, setForm] = useState({
    title: "",
    category: "",
    amount: "",
    date: getLocalDateString(),
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForm(
      expense
        ? {
            title: expense.title,
            category: expense.category,
            amount: String(expense.amount),
            date: expense.date,
          }
        : {
            title: "",
            category: "",
            amount: "",
            date: getLocalDateString(),
          }
    );
  }, [expense, open]);

  if (!open) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const amount = Number(form.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      toast.error("Amount must be greater than zero.");
      setIsSubmitting(false);
      return;
    }

    const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(form.date)
      ? new Date(`${form.date}T00:00:00Z`)
      : null;
    if (
      !parsedDate ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== form.date
    ) {
      toast.error("Please choose a valid date.");
      setIsSubmitting(false);
      return;
    }

    try {
      const succeeded = expense
        ? await updateExpense(expense.id, form)
        : await addExpense(form);
      if (!succeeded) return;

      toast.success(expense ? "Expense updated!" : "Expense added!");
      setForm({
        title: "",
        category: "",
        amount: "",
        date: getLocalDateString(),
      });
      onClose();
    } catch (error) {
      toast.error(error.message || `Failed to ${expense ? "update" : "add"} expense.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F19]/70 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="expense-modal-title"
        className="bento-card w-full max-w-[460px] p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2
              id="expense-modal-title"
              className="text-lg font-bold text-[#0F172A] dark:text-[#F9FAFB]"
            >
              {expense ? "Edit Expense" : "Add Expense"}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Record accurate transaction details below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close expense dialog"
            className="rounded-xl border border-[#E2E8F0] p-2 text-[#64748B] transition hover:bg-slate-100 hover:text-[#0F172A] dark:border-white/[0.08] dark:text-[#9CA3AF] dark:hover:bg-white/[0.06] dark:hover:text-[#F9FAFB]"
          >
            <LuX className="text-base" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
              Expense Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="e.g. Monthly groceries"
              value={form.title}
              onChange={handleChange}
              className="fintech-input"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="fintech-input dark:bg-[#111827]"
              required
            >
              <option value="" className="dark:bg-[#151D2B]">
                Select Category
              </option>
              {CATEGORY_NAMES.map((category) => (
                <option key={category} value={category} className="dark:bg-[#151D2B]">
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                Amount
              </label>
              <input
                type="number"
                name="amount"
                placeholder="0"
                value={form.amount}
                onChange={handleChange}
                className="fintech-input tabular-nums"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                Date
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="fintech-input"
                required
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="fintech-btn-secondary w-1/3"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="fintech-btn-primary w-2/3"
            >
              {isSubmitting ? "Saving..." : expense ? "Save Changes" : "Add Expense"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
