import { Link } from "react-router-dom";
import { FaArrowRight, FaMagic } from "react-icons/fa";
import Illustration from "../Illustration";
import { formatCurrency } from "../../utils/formatCurrency";

export default function AIInsightCard({
  monthlyExpense,
  prevMonthExpense,
  totalIncome,
  savings,
  topCategory,
}) {
  let headline = "Start tracking to unlock smart insights";
  let description =
    "Add your monthly expenses and income to receive personalized 50/30/20 savings tips.";

  if (monthlyExpense > 0) {
    if (prevMonthExpense > 0 && totalIncome > 0) {
      const prevSavings = totalIncome - prevMonthExpense;
      if (prevSavings > 0 && savings > prevSavings) {
        const morePct = Math.round(((savings - prevSavings) / prevSavings) * 100);
        headline = `You're saving ${morePct}% more than last month!`;
        description =
          "Your expenses are trending lower than last month. Consider directing extra savings into an emergency or investment goal.";
      } else if (monthlyExpense < prevMonthExpense) {
        const dropPct = Math.round(((prevMonthExpense - monthlyExpense) / prevMonthExpense) * 100);
        headline = `Your spending is down ${dropPct}% vs last month`;
        description = topCategory
          ? `${topCategory[0]} is your leading category at ${formatCurrency(topCategory[1])}.`
          : "Great discipline keeping recurring expenses controlled this month.";
      } else {
        headline = `${topCategory ? topCategory[0] : "Monthly"} spending needs a closer look`;
        description = topCategory
          ? `You've spent ${formatCurrency(topCategory[1])} on ${topCategory[0]} this month.`
          : "Review your category budgets to stay ahead of your savings target.";
      }
    } else if (totalIncome > 0) {
      const savingsPct = Math.max(0, Math.round((savings / totalIncome) * 100));
      headline =
        savings >= totalIncome * 0.2
          ? `You're saving ${savingsPct}% of your monthly income!`
          : `${topCategory ? topCategory[0] : "Top category"} leads your spending`;
      description =
        savings >= totalIncome * 0.2
          ? "Your expenses are well within the 50/30/20 rule. Consider investing a portion of your savings."
          : `You've spent ${formatCurrency(monthlyExpense)} so far. Aim for 20% (${formatCurrency(totalIncome * 0.2)}) in savings.`;
    } else if (topCategory) {
      headline = `${topCategory[0]} is your top spend at ${formatCurrency(topCategory[1])}`;
      description =
        "Set your monthly income in Profile so Expenza can calculate your real savings rate.";
    }
  }

  return (
    <section className="glass-card glow-card-violet flex flex-col justify-between p-5 sm:p-6">
      <div className="pointer-events-none absolute -bottom-10 right-0 h-36 w-36 rounded-full bg-fuchsia-500/25 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-500/20 text-xs text-violet-600 dark:border-white/15 dark:text-violet-300">
            <FaMagic />
          </span>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            AI Insight
          </h2>
          <span className="rounded-full border border-violet-400/30 bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:text-violet-200">
            Beta
          </span>
        </div>
      </div>

      <div className="relative z-10 my-4 grid grid-cols-[1fr_auto] items-center gap-3">
        <div>
          <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">
            {headline}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300/85">
            {description}
          </p>
        </div>

        <div className="relative shrink-0">
          <div className="pointer-events-none absolute inset-0 rounded-full bg-violet-500/35 blur-xl" />
          <Illustration
            name="chatbot-avatar"
            alt="Futuristic AI assistant"
            loading="eager"
            className="relative h-20 w-20 rounded-2xl border border-white/20 shadow-lg"
          />
        </div>
      </div>

      <div className="relative z-10">
        <Link to="/dashboard/ai" className="glass-btn-primary w-full py-2.5 text-xs">
          Get Detailed Insights <FaArrowRight className="text-[10px]" />
        </Link>
      </div>
    </section>
  );
}
