import { useMemo } from "react";
import { FaRobot, FaChartLine } from "react-icons/fa";
import { useExpense } from "../context/ExpenseContext";
import { getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";
import Illustration from "../components/Illustration";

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
    <div className="space-y-6">
      <div className="glass-card relative overflow-hidden p-5 sm:p-6">
        <div className="relative overflow-hidden rounded-2xl">
          <Illustration
            name="prediction-banner"
            alt="Holographic financial forecast over a glowing grid"
            loading="eager"
            className="max-h-64 w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d20]/90 via-[#090d20]/35 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <span className="rounded-full border border-violet-300/40 bg-violet-500/30 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              3-Month Rolling Forecast
            </span>
            <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              AI Expense Prediction
            </h1>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="glass-card glow-card-violet p-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/20 text-xl text-violet-600 dark:text-violet-300">
              <FaRobot />
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Next Month Prediction
            </h2>
          </div>

          {prediction.enoughData ? (
            <>
              <p className="mb-5 text-sm text-slate-500 dark:text-slate-300">
                Based on the average of your latest three months of expenses.
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Predicted Total Expense
                  </p>
                  <p className="mt-1 text-4xl font-bold text-violet-600 dark:text-violet-300">
                    {formatCurrency(prediction.predicted)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Predicted Savings
                  </p>
                  <p className="mt-1 text-2xl font-bold text-emerald-500">
                    {formatCurrency(prediction.savings)}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Not enough data. Add expenses in at least three months to generate a forecast.
            </p>
          )}
        </div>

        <div className="glass-card p-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-500/20 text-xl text-rose-500 dark:text-pink-300">
              <FaChartLine />
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Spending Analysis
            </h2>
          </div>

          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-center justify-between rounded-xl border border-slate-200/60 bg-white/50 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
              <span>Current month spending</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {formatCurrency(monthlyExpense)}
              </span>
            </li>
            <li className="flex items-center justify-between rounded-xl border border-slate-200/60 bg-white/50 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
              <span>Trend</span>
              <span className="font-bold text-violet-600 dark:text-violet-300">
                {prediction.trend}
              </span>
            </li>
            {prediction.enoughData && topCategories[0] ? (
              <li className="flex items-center justify-between rounded-xl border border-slate-200/60 bg-white/50 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                <span>Top category</span>
                <span className="font-bold text-rose-500 dark:text-pink-400">
                  {topCategories[0][0]} ({formatCurrency(topCategories[0][1])})
                </span>
              </li>
            ) : (
              <li className="rounded-xl border border-dashed border-slate-300/70 px-4 py-3 text-xs text-slate-500 dark:border-white/15 dark:text-slate-400">
                Add more transaction history for category-level forecasts.
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Predictions;
