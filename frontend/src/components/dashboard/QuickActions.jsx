import { createElement } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaReceipt, FaPiggyBank } from "react-icons/fa";

export default function QuickActions({ onAddExpense }) {
  const actions = [
    {
      label: "Add expense",
      description: "Record a new transaction",
      icon: FaPlus,
      onClick: onAddExpense,
      color: "bg-brand-indigo text-white",
    },
    {
      label: "Transactions",
      description: "Review your activity",
      icon: FaReceipt,
      to: "/dashboard/transactions",
      color: "bg-indigo-50 text-brand-indigo dark:bg-indigo-500/10",
    },
    {
      label: "Manage budgets",
      description: "Set category limits",
      icon: FaPiggyBank,
      to: "/dashboard/budget",
      color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10",
    },
  ];

  return (
    <section className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-brand-card sm:p-6">
      <h2 className="font-bold text-slate-900 dark:text-white">Quick actions</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Common tasks, one click away</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
        {actions.map(({ label, description, icon: Icon, to, onClick, color }) => {
          const content = (
            <>
              <span className={`rounded-xl p-3 ${color}`}>{createElement(Icon)}</span>
              <span>
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">{label}</span>
                <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">{description}</span>
              </span>
            </>
          );

          return to ? (
            <Link
              key={label}
              to={to}
              className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3 transition hover:border-indigo-100 hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:bg-indigo-500/5"
            >
              {content}
            </Link>
          ) : (
            <button
              key={label}
              type="button"
              onClick={onClick}
              className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3 text-left transition hover:border-indigo-100 hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:bg-indigo-500/5"
            >
              {content}
            </button>
          );
        })}
      </div>
    </section>
  );
}
