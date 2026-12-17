import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { useExpense } from "../context/ExpenseContext";
import { CATEGORY_NAMES } from "../utils/categories";
import { formatCurrency } from "../utils/formatCurrency";
import { getLocalMonthString } from "../utils/date";
import BentoCard from "../components/ui/BentoCard";
import Badge from "../components/ui/Badge";
import Illustration from "../components/Illustration";
import CategoryIcon from "../components/CategoryIcon";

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
  const totalUsedPct = totalBudget > 0 ? Math.round((totalBudgetedSpent / totalBudget) * 100) : 0;

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A] dark:text-[#F9FAFB] sm:text-2xl">
            Budget Planner
          </h2>
          <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF] sm:text-sm">
            Current-month category limits ({currentMonth})
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="fintech-btn-primary self-start sm:self-auto"
        >
          {isSaving ? "Saving..." : "Save Budgets"}
        </button>
      </div>

      {hasLimits && (
        <BentoCard variant="featured" className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                Monthly Budget Utilization
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums text-[#0F172A] dark:text-[#F9FAFB]">
                {formatCurrency(totalBudgetedSpent)}{" "}
                <span className="text-sm font-normal text-[#64748B] dark:text-[#9CA3AF]">
                  of {formatCurrency(totalBudget)}
                </span>
              </p>
            </div>
            <Badge tone={totalBudgetedSpent > totalBudget ? "expense" : "emerald"}>
              {totalUsedPct}% used
            </Badge>
          </div>
        </BentoCard>
      )}

      {!hasLimits && (
        <BentoCard className="p-6 text-center">
          <Illustration
            name="empty-budget"
            alt="Piggy bank beside an empty budget gauge"
            className="mx-auto w-full max-w-xs rounded-xl"
          />
          <p className="mt-3 text-sm text-[#64748B] dark:text-[#9CA3AF]">
            Set a monthly limit for any category below to start tracking your budget.
          </p>
        </BentoCard>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {CATEGORY_NAMES.map((category) => {
          const spent = getCategorySpent(category);
          const limit = Number(localBudgets[category] ?? 0);
          const progress = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
          const isOver = limit > 0 && spent > limit;
          const isWarning = !isOver && limit > 0 && spent >= limit * 0.85;

          return (
            <BentoCard key={category} interactive className="p-5">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-2.5">
                    <CategoryIcon category={category} />
                    <h3 className="font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
                      {category}
                    </h3>
                  </span>
                  <p
                    className={`mt-1.5 text-xs tabular-nums ${
                      isOver
                        ? "font-semibold text-[#DC2626] dark:text-[#F87171]"
                        : isWarning
                          ? "font-semibold text-[#D97706] dark:text-[#FBBF24]"
                          : "text-[#64748B] dark:text-[#9CA3AF]"
                    }`}
                  >
                    {formatCurrency(spent)} spent this month
                  </p>
                </div>

                <input
                  type="number"
                  min="0"
                  placeholder="Limit"
                  aria-label={`${category} monthly budget limit`}
                  className="fintech-input w-32 text-right font-semibold tabular-nums"
                  value={localBudgets[category] ?? ""}
                  onChange={(e) => handleLimitChange(category, e.target.value)}
                />
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
                <Motion.div
                  className={`h-full rounded-full ${
                    isOver
                      ? "bg-[#F87171]"
                      : isWarning
                        ? "bg-[#FBBF24]"
                        : "bg-[#10B981]"
                  }`}
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: reduceMotion ? 0 : 0.4 }}
                />
              </div>
            </BentoCard>
          );
        })}
      </div>
    </div>
  );
}
