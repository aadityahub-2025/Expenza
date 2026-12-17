import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { LuPlus, LuSearch } from "react-icons/lu";
import BentoCard from "../components/ui/BentoCard";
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
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A] dark:text-[#F9FAFB] sm:text-2xl">
            Transactions
          </h2>
          <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF] sm:text-sm">
            {filteredExpenses.length} items · Total{" "}
            <span className="font-semibold tabular-nums text-[#DC2626] dark:text-[#F87171]">
              {formatCurrency(filteredTotal)}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={openAddExpense}
          className="fintech-btn-primary self-start sm:self-auto"
        >
          <LuPlus className="text-base" />
          Add Expense
        </button>
      </div>

      {/* Filters */}
      <BentoCard className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <LuSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#64748B] dark:text-[#9CA3AF]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, category, or date..."
              aria-label="Filter transactions"
              className="fintech-input pl-9"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["All", ...CATEGORY_NAMES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                  selectedCategory === cat
                    ? "border-emerald-500/30 bg-[#059669] text-white dark:bg-[#10B981] dark:text-[#042117]"
                    : "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] hover:text-[#0F172A] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </BentoCard>

      {/* Table / Mobile Cards */}
      <BentoCard className="p-4 sm:p-6">
        <ExpenseTable
          items={filteredExpenses}
          onEdit={editExpense}
          onAddExpense={openAddExpense}
        />
      </BentoCard>
    </div>
  );
}
