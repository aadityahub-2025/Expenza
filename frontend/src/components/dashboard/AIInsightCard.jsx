import { Link } from "react-router-dom";
import { LuArrowRight, LuSparkles } from "react-icons/lu";
import BentoCard from "../ui/BentoCard";
import Badge from "../ui/Badge";
import { formatCurrency } from "../../utils/formatCurrency";

export default function AIInsightCard({
  monthlyExpense,
  prevMonthExpense,
  totalIncome,
  savings,
  topCategory,
  className = "",
}) {
  let headline = "Start tracking to unlock insights";
  let description =
    "Record your monthly expenses and income to get tailored 50/30/20 allocation feedback.";

  if (monthlyExpense > 0) {
    if (prevMonthExpense > 0 && totalIncome > 0) {
      const prevSavings = totalIncome - prevMonthExpense;
      if (prevSavings > 0 && savings > prevSavings) {
        const morePct = Math.round(((savings - prevSavings) / prevSavings) * 100);
        headline = `Saving ${morePct}% more than last month`;
        description =
          "Your monthly outflows are trending lower. Keep directing surplus balance into savings.";
      } else if (monthlyExpense < prevMonthExpense) {
        const dropPct = Math.round(((prevMonthExpense - monthlyExpense) / prevMonthExpense) * 100);
        headline = `Spending down ${dropPct}% vs last month`;
        description = topCategory
          ? `${topCategory[0]} leads this month at ${formatCurrency(topCategory[1])}.`
          : "Recurring expenses are pacing well below last month.";
      } else {
        headline = `${topCategory ? topCategory[0] : "Monthly"} leads your spend`;
        description = topCategory
          ? `You've spent ${formatCurrency(topCategory[1])} on ${topCategory[0]} this month.`
          : "Review your category limits to keep monthly savings on target.";
      }
    } else if (totalIncome > 0) {
      const savingsPct = Math.max(0, Math.round((savings / totalIncome) * 100));
      headline =
        savings >= totalIncome * 0.2
          ? `Saving ${savingsPct}% of monthly income`
          : `${topCategory ? topCategory[0] : "Top category"} leads spending`;
      description =
        savings >= totalIncome * 0.2
          ? "Your spending meets the 20% savings benchmark under the 50/30/20 framework."
          : `You've spent ${formatCurrency(monthlyExpense)} this month. Target ${formatCurrency(totalIncome * 0.2)} in savings.`;
    } else if (topCategory) {
      headline = `${topCategory[0]} is ${formatCurrency(topCategory[1])}`;
      description =
        "Configure monthly income in Profile to unlock savings-rate and 50/30/20 recommendations.";
    }
  }

  return (
    <BentoCard
      variant="glass"
      className={`flex flex-col justify-between p-5 sm:p-6 ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-sm text-[#059669] dark:text-[#34D399]">
              <LuSparkles />
            </span>
            <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB] sm:text-base">
              AI Insights
            </h2>
          </div>
          <Badge tone="emerald">50/30/20</Badge>
        </div>

        <h3 className="mt-4 text-base font-bold leading-snug text-[#0F172A] dark:text-[#F9FAFB]">
          {headline}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#9CA3AF]">
          {description}
        </p>
      </div>

      <Link
        to="/dashboard/ai"
        className="fintech-btn-secondary mt-5 w-full py-2 text-xs"
      >
        Explore AI Insights <LuArrowRight className="text-xs" />
      </Link>
    </BentoCard>
  );
}
