import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { FaPlus, FaSearch } from "react-icons/fa";
import ExpenseTable from "../components/ExpenseTable";
import { useExpense } from "../context/ExpenseContext";
import { CATEGORY_NAMES } from "../utils/categories";
import { formatCurrency } from "../utils/formatCurrency";

export default function Transactions() {
  const { openAddExpense, editExpense } = useOutletContext();
  const { expenses } = useExpense();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredExpenses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return expenses.filter((expense) => {
      const matchesCat =
        selectedCategory === "All" || expense.category === selectedCategory;
      const matchesQuery =
        !q ||
        expense.title.toLowerCase().includes(q) ||
        expense.category.toLowerCase().includes(q) ||
        expense.date.includes(q);
      return matchesCat && matchesQuery;
    });
  }, [expenses, query, selectedCategory]);

  const filteredTotal = filteredExpenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            All Transactions
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {filteredExpenses.length} transactions · Total{" "}
            <span className="font-semibold text-rose-500 dark:text-pink-400">
              {formatCurrency(filteredTotal)}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={openAddExpense}
          className="glass-btn-primary"
        >
          <FaPlus className="text-xs" />
          Add Expense
        </button>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <FaSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, category, or date..."
              aria-label="Filter transactions"
              className="glass-input pl-9"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", ...CATEGORY_NAMES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-[0_6px_18px_rgba(124,58,237,0.35)]"
                    : "border border-slate-200/80 bg-white/70 text-slate-600 hover:border-violet-400/50 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Glass Table */}
      <div className="glass-card p-5 sm:p-6">
        <ExpenseTable
          items={filteredExpenses}
          onEdit={editExpense}
          onAddExpense={openAddExpense}
        />
      </div>
    </div>
  );
}
