import { FaPlus } from "react-icons/fa";

export default function DashboardHeader({ userName, onAddExpense }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium text-brand-indigo">Overview</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          Welcome back, {userName || "there"}
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Here is a clear view of your finances today.
        </p>
      </div>
      <button
        type="button"
        onClick={onAddExpense}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-indigo px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200/60 transition hover:-translate-y-0.5 hover:bg-indigo-700 dark:shadow-none"
      >
        <FaPlus />
        Add expense
      </button>
    </div>
  );
}
