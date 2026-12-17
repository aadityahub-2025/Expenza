import { useMemo } from "react";
import { FaMagic, FaExclamationTriangle, FaCheckCircle, FaLightbulb } from "react-icons/fa";
import { useExpense } from "../context/ExpenseContext";
import { getCategoryMeta } from "../utils/categories";
import { getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";
import Illustration from "../components/Illustration";

export default function AIInsights() {
  const { expenses, budgets, savings, totalIncome } = useExpense();

  const insights = useMemo(() => {
    const currentMonth = getLocalMonthString();
    const monthlyExpenses = expenses.filter((expense) =>
      expense.date.startsWith(currentMonth)
    );

    if (monthlyExpenses.length === 0) {
      return [{
        type: "info",
        text: "Add your first expense this month to see personalized insights.",
        icon: <FaLightbulb />,
      }];
    }

    const categoryTotals = monthlyExpenses.reduce((totals, expense) => {
      totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount);
      return totals;
    }, {});
    const highestCategory = Object.entries(categoryTotals)
      .sort((a, b) => b[1] - a[1])[0];
    const spentByType = monthlyExpenses.reduce((totals, expense) => {
      const type = getCategoryMeta(expense.category).type;
      totals[type] = (totals[type] || 0) + Number(expense.amount);
      return totals;
    }, { needs: 0, wants: 0, other: 0 });
    const result = [{
      type: "warning",
      text: `${highestCategory[0]} is your highest-spending category at ${formatCurrency(highestCategory[1])}.`,
      icon: <FaExclamationTriangle />,
    }];

    if (totalIncome > 0) {
      const needsTarget = totalIncome * 0.5;
      const wantsTarget = totalIncome * 0.3;
      const savingsTarget = totalIncome * 0.2;

      if (spentByType.needs > needsTarget) {
        result.push({
          type: "warning",
          text: `Needs spending is ${formatCurrency(spentByType.needs)} against a recommended ${formatCurrency(needsTarget)}.`,
          icon: <FaExclamationTriangle />,
        });
      }
      if (spentByType.wants > wantsTarget) {
        result.push({
          type: "danger",
          text: `Wants spending is ${formatCurrency(spentByType.wants)} against a recommended ${formatCurrency(wantsTarget)}.`,
          icon: <FaExclamationTriangle />,
        });
      }
      result.push({
        type: savings >= savingsTarget ? "success" : "info",
        text: savings >= savingsTarget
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

    return result;
  }, [budgets, expenses, savings, totalIncome]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="bg-indigo-600 text-white p-3 rounded-xl shadow-sm">
          <FaMagic className="text-xl" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">AI Insights</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Smart suggestions based on this month&apos;s spending.</p>
        </div>
      </div>

      <div className="space-y-4 max-w-3xl">
        {insights.length === 1 && insights[0].type === "info" && (
          <Illustration
            name="empty-insights"
            alt="A friendly AI lightbulb robot"
            className="w-full max-w-sm mx-auto rounded-2xl"
          />
        )}
        {insights.map((insight, index) => {
          const styles = {
            danger: "bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800/50 text-red-800 dark:text-red-300",
            warning: "bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800/50 text-amber-800 dark:text-amber-300",
            success: "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-300",
            info: "bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800/50 text-blue-800 dark:text-blue-300",
          }[insight.type];

          return (
            <div key={index} className={`${styles} border rounded-xl p-6 flex items-start gap-4 transition-colors`}>
              <div className="mt-1">{insight.icon}</div>
              <div>
                <h3 className="font-bold mb-1">Insight #{index + 1}</h3>
                <p className="text-sm opacity-90">{insight.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
