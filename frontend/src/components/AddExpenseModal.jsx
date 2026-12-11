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

    const amount = Number(form.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      toast.error("Amount must be greater than zero.");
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
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4">

      <div className="bg-white dark:bg-[#1f2937] rounded-2xl w-full max-w-[500px] p-6 border border-slate-200 dark:border-slate-700">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            {expense ? "Edit Expense" : "Add Expense"}
          </h2>

          <FaTimes
            className="cursor-pointer text-slate-500 dark:text-slate-300"
            onClick={onClose}
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="title"
            placeholder="Expense Title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none border border-slate-200 dark:border-slate-700"
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none border border-slate-200 dark:border-slate-700"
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
            className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none border border-slate-200 dark:border-slate-700"
            required
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none border border-slate-200 dark:border-slate-700"
            required
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg font-bold"
          >
            {expense ? "Save Changes" : "Add Expense"}
          </button>

        </form>

      </div>

    </div>
  );
}