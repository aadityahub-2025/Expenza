import { useState, useEffect } from "react";
import { useExpense } from "../context/ExpenseContext";
import toast from "react-hot-toast";
import { CATEGORY_NAMES } from "../utils/categories";
import { formatCurrency } from "../utils/formatCurrency";
import { getLocalMonthString } from "../utils/date";
import Illustration from "../components/Illustration";
import CategoryIcon from "../components/CategoryIcon";
import { motion as Motion, useReducedMotion } from "framer-motion";

export default function BudgetPlanner() {
  const { budgets, updateBudget, expenses } = useExpense();
  const [localBudgets, setLocalBudgets] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const reduceMotion = useReducedMotion();

  const currentMonth = getLocalMonthString();
  const monthlyExpenses = expenses.filter((e) => e.date.startsWith(currentMonth));
  const hasLimits = Object.values(localBudgets).some((value) => Number(value) > 0);

  useEffect(() => {
    setLocalBudgets(budgets);
  }, [budgets]);

  const handleLimitChange = (category, value) => {
    setLocalBudgets({ ...localBudgets, [category]: value });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const changes = CATEGORY_NAMES.filter(
        (category) => Number(localBudgets[category] ?? 0) !== Number(budgets[category] ?? 0)
      );
      await Promise.all(
        changes.map((category) => updateBudget(category, Number(localBudgets[category] ?? 0)))
      );
      toast.success("Budgets saved successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to save one or more budgets.");
    } finally {
      setIsSaving(false);
    }
  };

  const getCategorySpent = (category) =>
    monthlyExpenses
      .filter((e) => e.category === category)
      .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalBudget = CATEGORY_NAMES.reduce(
    (sum, category) => sum + Math.max(0, Number(localBudgets[category] ?? 0)),
    0
  );
  const totalBudgetedSpent = CATEGORY_NAMES.reduce((sum, category) => {
    const limit = Number(localBudgets[category] ?? 0);
    return limit > 0 ? sum + getCategorySpent(category) : sum;
  }, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Budget Planner
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Current-month limits &amp; tracking ({currentMonth})
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="glass-btn-primary px-6 py-2.5"
        >
          {isSaving ? "Saving..." : "Save Budgets"}
        </button>
      </div>

      {hasLimits && (
        <div className="glass-card glow-card-violet p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-300">
                Total Monthly Budget Usage
              </p>
              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {formatCurrency(totalBudgetedSpent)}{" "}
                <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                  of {formatCurrency(totalBudget)}
                </span>
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                totalBudgetedSpent > totalBudget
                  ? "bg-rose-500/20 text-rose-600 dark:text-rose-300"
                  : "bg-emerald-500/20 text-emerald-600 dark:text-emerald-300"
              }`}
            >
              {totalBudget > 0
                ? `${Math.round((totalBudgetedSpent / totalBudget) * 100)}% used`
                : "0% used"}
            </span>
          </div>
        </div>
      )}

      {!hasLimits && (
        <div className="glass-card p-6 text-center">
          <Illustration
            name="empty-budget"
            alt="Piggy bank beside an empty budget gauge"
            className="mx-auto w-full max-w-xs rounded-2xl"
          />
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">
            Set a monthly limit for any category below to start tracking your budget.
          </p>
        </div>
      )}

      <div className="glass-card p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CATEGORY_NAMES.map((category) => {
            const spent = getCategorySpent(category);
            const limit = Number(localBudgets[category] ?? 0);
            const progress = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
            const isOver = limit > 0 && spent > limit;

            return (
              <div
                key={category}
                className="rounded-2xl border border-slate-200/70 bg-white/60 p-5 transition hover:border-violet-400/40 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.07]"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-2.5">
                      <CategoryIcon category={category} />
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {category}
                      </h3>
                    </span>
                    <p
                      className={`mt-1.5 text-xs ${
                        isOver
                          ? "font-semibold text-rose-500 dark:text-pink-400"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {formatCurrency(spent)} spent this month
                    </p>
                  </div>

                  <input
                    type="number"
                    min="0"
                    placeholder="Set limit"
                    aria-label={`${category} monthly budget limit`}
                    className="glass-input w-32 text-right font-semibold"
                    value={localBudgets[category] ?? ""}
                    onChange={(e) => handleLimitChange(category, e.target.value)}
                  />
                </div>

                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                  <Motion.div
                    className={`h-full rounded-full ${
                      isOver
                        ? "bg-gradient-to-r from-rose-500 to-pink-500"
                        : "bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-400"
                    }`}
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: reduceMotion ? 0 : 0.45 }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
