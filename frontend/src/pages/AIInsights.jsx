import { useMemo } from "react";
import { FaMagic, FaExclamationTriangle, FaCheckCircle, FaLightbulb } from "react-icons/fa";
import { useExpense } from "../context/ExpenseContext";
import { getCategoryMeta } from "../utils/categories";
import { getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";
import Illustration from "../components/Illustration";

export default function AIInsights() {
  const { expenses, budgets, savings, totalIncome } = useExpense();

  const { insights, spentByType } = useMemo(() => {
    const currentMonth = getLocalMonthString();
    const monthlyExpenses = expenses.filter((expense) =>
      expense.date.startsWith(currentMonth)
    );

    const typeTotals = monthlyExpenses.reduce(
      (totals, expense) => {
        const type = getCategoryMeta(expense.category).type;
        totals[type] = (totals[type] || 0) + Number(expense.amount);
        return totals;
      },
      { needs: 0, wants: 0, other: 0 }
    );

    if (monthlyExpenses.length === 0) {
      return {
        spentByType: typeTotals,
        insights: [
          {
            type: "info",
            text: "Add your first expense this month to see personalized insights.",
            icon: <FaLightbulb />,
          },
        ],
      };
    }

    const categoryTotals = monthlyExpenses.reduce((totals, expense) => {
      totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount);
      return totals;
    }, {});
    const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

    const result = [
      {
        type: "warning",
        text: `${highestCategory[0]} is your highest-spending category at ${formatCurrency(highestCategory[1])}.`,
        icon: <FaExclamationTriangle />,
      },
    ];

    if (totalIncome > 0) {
      const needsTarget = totalIncome * 0.5;
      const wantsTarget = totalIncome * 0.3;
      const savingsTarget = totalIncome * 0.2;

      if (typeTotals.needs > needsTarget) {
        result.push({
          type: "warning",
          text: `Needs spending is ${formatCurrency(typeTotals.needs)} against a recommended ${formatCurrency(needsTarget)}.`,
          icon: <FaExclamationTriangle />,
        });
      }
      if (typeTotals.wants > wantsTarget) {
        result.push({
          type: "danger",
          text: `Wants spending is ${formatCurrency(typeTotals.wants)} against a recommended ${formatCurrency(wantsTarget)}.`,
          icon: <FaExclamationTriangle />,
        });
      }
      result.push({
        type: savings >= savingsTarget ? "success" : "info",
        text:
          savings >= savingsTarget
            ? `Your current savings of ${formatCurrency(savings)} meet the 20% target.`
            : `You are ${formatCurrency(Math.max(0, savingsTarget - savings))} short of the 20% savings target.`,
        icon: savings >= savingsTarget ? <FaCheckCircle /> : <FaLightbulb />,
      });
    }

    Object.entries(budgets).forEach(([category, limit]) => {
      const numericLimit = Number(limit);
      const spent = categoryTotals[category] || 0;
      if (numericLimit > 0 && spent > numericLimit) {
        result.push({
          type: "danger",
          text: `${category} is over budget by ${formatCurrency(spent - numericLimit)}.`,
          icon: <FaExclamationTriangle />,
        });
      }
    });

    return { insights: result, spentByType: typeTotals };
  }, [budgets, expenses, savings, totalIncome]);

  const ruleRows = [
    { label: "Needs (50%)", spent: spentByType.needs, target: totalIncome * 0.5, color: "from-indigo-500 to-violet-500" },
    { label: "Wants (30%)", spent: spentByType.wants, target: totalIncome * 0.3, color: "from-fuchsia-500 to-pink-500" },
    { label: "Savings (20%)", spent: Math.max(0, savings), target: totalIncome * 0.2, color: "from-emerald-500 to-teal-400" },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-card glow-card-violet p-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl text-white shadow-[0_0_24px_rgba(139,92,246,0.45)]">
              <FaMagic />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  AI Insights
                </h1>
                <span className="rounded-full border border-violet-400/30 bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:text-violet-200">
                  50/30/20 Engine
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-300 sm:text-sm">
                Smart recommendations generated from this month&apos;s real transactions.
              </p>
            </div>
          </div>

          <Illustration
            name="chatbot-avatar"
            alt="Expenza AI Assistant"
            className="h-16 w-16 rounded-2xl border border-white/20 shadow-lg"
          />
        </div>

        {totalIncome > 0 && (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {ruleRows.map((row) => {
              const pct = row.target > 0 ? Math.min(100, Math.round((row.spent / row.target) * 100)) : 0;
              return (
                <div
                  key={row.label}
                  className="rounded-2xl border border-slate-200/70 bg-white/60 p-4 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <span>{row.label}</span>
                    <span>{pct}%</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {formatCurrency(row.spent)} / {formatCurrency(row.target)}
                  </p>
                  <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${row.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {insights.length === 1 && insights[0].type === "info" && (
          <Illustration
            name="empty-insights"
            alt="A friendly AI lightbulb robot"
            className="mx-auto w-full max-w-xs rounded-2xl"
          />
        )}

        {insights.map((insight, index) => {
          const styles = {
            danger:
              "border-rose-300/60 bg-rose-50/85 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-200",
            warning:
              "border-amber-300/60 bg-amber-50/85 text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200",
            success:
              "border-emerald-300/60 bg-emerald-50/85 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200",
            info:
              "border-violet-300/60 bg-violet-50/85 text-violet-900 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200",
          }[insight.type];

          return (
            <div
              key={index}
              className={`${styles} flex items-start gap-4 rounded-2xl border p-5 backdrop-blur-xl transition`}
            >
              <div className="mt-0.5 text-lg">{insight.icon}</div>
              <div>
                <h3 className="text-sm font-bold">Insight #{index + 1}</h3>
                <p className="mt-1 text-sm opacity-90">{insight.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
