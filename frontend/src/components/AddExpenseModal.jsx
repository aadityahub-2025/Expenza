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
    setForm(expense ? {
      title: expense.title,
      category: expense.category,
      amount: String(expense.amount),
      date: expense.date,
    } : {
      title: "",
      category: "",
      amount: "",
      date: getLocalDateString(),
    });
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">

      <div role="dialog" aria-modal="true" aria-labelledby="expense-modal-title" className="w-full max-w-[500px] rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-brand-card">

        <div className="flex justify-between items-center mb-6">
          <h2 id="expense-modal-title" className="text-2xl font-bold text-slate-800 dark:text-white">
            {expense ? "Edit Expense" : "Add Expense"}
          </h2>

          <button type="button" aria-label="Close expense dialog">
          <FaTimes
            className="cursor-pointer text-slate-500 dark:text-slate-300"
            onClick={onClose}
          />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="title"
            placeholder="Expense Title"
            value={form.title}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-brand-indigo focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-brand-indigo focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            required
          >
            <option value="">Select Category</option>
            {CATEGORY_NAMES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-brand-indigo focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            required
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-brand-indigo focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            required
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-brand-indigo py-3 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Saving..." : expense ? "Save Changes" : "Add Expense"}
          </button>

        </form>

      </div>

    </div>
  );
}