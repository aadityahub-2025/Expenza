import { useMemo } from "react";
import { LuBot, LuTrendingUp } from "react-icons/lu";
import { useExpense } from "../context/ExpenseContext";
import { getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";
import BentoCard from "../components/ui/BentoCard";
import Badge from "../components/ui/Badge";

const Predictions = () => {
  const { expenses, monthlyExpense, totalIncome } = useExpense();

  const prediction = useMemo(() => {
    const monthlyTotals = expenses.reduce((totals, expense) => {
      const month = expense.date.slice(0, 7);
      totals[month] = (totals[month] || 0) + Number(expense.amount);
      return totals;
    }, {});
    const history = Object.entries(monthlyTotals)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-3);

    if (history.length < 3) {
      return {
        enoughData: false,
        predicted: 0,
        trend: "Not enough data",
        savings: 0,
        categories: {},
      };
    }

    const values = history.map(([, amount]) => amount);
    const predicted = values.reduce((sum, value) => sum + value, 0) / values.length;
    const previousAverage = (values[0] + values[1]) / 2;
    const difference = previousAverage ? (values[2] - previousAverage) / previousAverage : 0;
    const trend = difference > 0.05 ? "Rising" : difference < -0.05 ? "Falling" : "Stable";
    const currentMonth = getLocalMonthString();
    const categories = expenses
      .filter((expense) => expense.date.startsWith(currentMonth))
      .reduce((totals, expense) => {
        totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount);
        return totals;
      }, {});

    return {
      enoughData: true,
      predicted,
      trend,
      savings: Math.max(0, totalIncome - predicted),
      categories,
    };
  }, [expenses, totalIncome]);

  const topCategories = Object.entries(prediction.categories)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#0F172A] dark:text-[#F9FAFB] sm:text-2xl">
            Expense Predictions
          </h1>
          <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF] sm:text-sm">
            Rolling 3-month spending forecast and trend detection.
          </p>
        </div>
        <Badge tone="emerald">3-Month Model</Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <BentoCard variant="featured" className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/15 text-lg text-[#059669] dark:text-[#34D399]">
              <LuBot />
            </span>
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F9FAFB]">
              Next Month Forecast
            </h2>
          </div>

          {prediction.enoughData ? (
            <>
              <p className="mb-5 text-sm text-[#64748B] dark:text-[#9CA3AF]">
                Calculated from the average of your latest three monthly expense totals.
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                    Predicted Total Expense
                  </p>
                  <p className="mt-1 text-3xl font-bold tabular-nums text-[#0F172A] dark:text-[#F9FAFB]">
                    {formatCurrency(prediction.predicted)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                    Projected Savings
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-[#16A34A] dark:text-[#22C55E]">
                    {formatCurrency(prediction.savings)}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#9CA3AF]">
              Not enough data. Add expenses in at least three months to generate a forecast.
            </p>
          )}
        </BentoCard>

        <BentoCard className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-lg text-[#059669] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#34D399]">
              <LuTrendingUp />
            </span>
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F9FAFB]">
              Spending Analysis
            </h2>
          </div>

          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <span className="text-[#64748B] dark:text-[#9CA3AF]">Current month spending</span>
              <span className="font-bold tabular-nums text-[#0F172A] dark:text-[#F9FAFB]">
                {formatCurrency(monthlyExpense)}
              </span>
            </li>
            <li className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <span className="text-[#64748B] dark:text-[#9CA3AF]">Trend</span>
              <Badge
                tone={
                  prediction.trend === "Rising"
                    ? "expense"
                    : prediction.trend === "Falling"
                      ? "income"
                      : "neutral"
                }
              >
                {prediction.trend}
              </Badge>
            </li>
            {prediction.enoughData && topCategories[0] ? (
              <li className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <span className="text-[#64748B] dark:text-[#9CA3AF]">Top category</span>
                <span className="font-bold tabular-nums text-[#DC2626] dark:text-[#F87171]">
                  {topCategories[0][0]} ({formatCurrency(topCategories[0][1])})
                </span>
              </li>
            ) : (
              <li className="rounded-xl border border-dashed border-[#E2E8F0] px-4 py-3 text-xs text-[#64748B] dark:border-white/[0.08] dark:text-[#9CA3AF]">
                Add more transaction history for category-level forecasts.
              </li>
            )}
          </ul>
        </BentoCard>
      </div>
    </div>
  );
};

export default Predictions;
