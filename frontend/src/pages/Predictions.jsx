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
    <div className="p-4 sm:p-8 text-slate-900 dark:text-white bg-white dark:bg-[#0b1220] border border-slate-100 dark:border-slate-800 rounded-2xl min-h-[80vh]">
      <Illustration
        name="prediction-banner"
        alt="Holographic financial forecast over a glowing grid"
        loading="eager"
        className="w-full rounded-2xl mb-6 max-h-72"
      />
      <h1 className="text-4xl font-bold mb-6">AI Expense Prediction</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-50 dark:bg-[#1b2238] p-6 rounded-2xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <FaRobot className="text-4xl text-cyan-400" />
            <h2 className="text-2xl font-semibold">Next Month Prediction</h2>
          </div>

          {prediction.enoughData ? (
            <>
              <p className="text-gray-400 mb-4">
                Based on the average of your last three months, we predict next month&apos;s expenses.
              </p>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-400">Predicted Total Expense</p>
                  <h1 className="text-5xl font-bold text-cyan-400">
                    {formatCurrency(prediction.predicted)}
                  </h1>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Predicted Savings</p>
                  <p className="text-2xl font-bold text-green-400">
                    {formatCurrency(prediction.savings)}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <p className="text-gray-300">Not enough data. Add expenses in at least three months to generate a forecast.</p>
          )}
        </div>

        <div className="bg-slate-50 dark:bg-[#1b2238] p-6 rounded-2xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <FaChartLine className="text-4xl text-pink-400" />
            <h2 className="text-2xl font-semibold">Spending Analysis</h2>
          </div>

          <ul className="space-y-3 text-sm text-gray-300">
            <li>Current month spending: {formatCurrency(monthlyExpense)}</li>
            <li>Trend: {prediction.trend}</li>
            {prediction.enoughData && topCategories[0] ? (
              <li>
                Top category: {topCategories[0][0]} ({formatCurrency(topCategories[0][1])})
              </li>
            ) : (
              <li>Add more transaction history for category analysis.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Predictions;
