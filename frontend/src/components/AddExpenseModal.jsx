import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="expense-modal-title"
        className="glass-panel w-full max-w-[480px] rounded-3xl p-6"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 id="expense-modal-title" className="text-xl font-bold text-slate-900 dark:text-white">
            {expense ? "Edit Expense" : "Add Expense"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close expense dialog"
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
              Expense Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="e.g. Zomato Order"
              value={form.title}
              onChange={handleChange}
              className="glass-input"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="glass-input dark:bg-[#191c3d]"
              required
            >
              <option value="" className="dark:bg-[#141634]">
                Select Category
              </option>
              {CATEGORY_NAMES.map((category) => (
                <option key={category} value={category} className="dark:bg-[#141634]">
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Amount
              </label>
              <input
                type="number"
                name="amount"
                placeholder="0"
                value={form.amount}
                onChange={handleChange}
                className="glass-input"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Date
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="glass-input"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="glass-btn-primary mt-2 w-full py-3"
          >
            {isSubmitting ? "Saving..." : expense ? "Save Changes" : "Add Expense"}
          </button>
        </form>
      </div>
    </div>
  );
}
