import { FaArrowDown, FaArrowUp, FaBullseye, FaWallet } from "react-icons/fa";
import SummaryCard from "../SummaryCard";
import { formatCurrency } from "../../utils/formatCurrency";

const formatTrendPercent = (current, previous) => {
  if (!Number.isFinite(previous) || previous <= 0) return null;
  const pct = ((current - previous) / previous) * 100;
  const rounded = Math.abs(pct).toFixed(1);
  return { pct, rounded };
};

export default function SummaryGrid({
  savings,
  totalIncome,
  monthlyExpense,
  prevMonthExpense = 0,
}) {
  const prevSavings = totalIncome > 0 && prevMonthExpense > 0 ? totalIncome - prevMonthExpense : 0;
  const balanceDiff = formatTrendPercent(savings, Math.abs(prevSavings));
  const expenseDiff = formatTrendPercent(monthlyExpense, prevMonthExpense);
  const savingsRate =
    totalIncome > 0 ? Math.round((savings / totalIncome) * 100) : null;

  const cards = [
    {
      title: "Total Balance",
      numericValue: savings,
      formatValue: formatCurrency,
      featured: true,
      icon: <FaWallet />,
      iconClassName:
        "bg-gradient-to-br from-indigo-500/40 to-violet-500/40 text-violet-600 dark:text-violet-200 shadow-[0_0_20px_rgba(139,92,246,0.45)]",
      trend: balanceDiff
        ? {
            icon: balanceDiff.pct >= 0 ? <FaArrowUp className="text-[10px]" /> : <FaArrowDown className="text-[10px]" />,
            label: `${balanceDiff.pct >= 0 ? "+" : "-"}${balanceDiff.rounded}% vs last month`,
            colorClass:
              balanceDiff.pct >= 0
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-500 dark:text-pink-400",
          }
        : {
            label: "Monthly income minus expenses",
            colorClass: "text-emerald-600 dark:text-emerald-400",
          },
    },
    {
      title: "Total Expenses",
      numericValue: monthlyExpense,
      formatValue: formatCurrency,
      icon: <FaArrowDown />,
      iconClassName:
        "bg-rose-500/15 text-rose-500 dark:bg-pink-500/20 dark:text-pink-300 shadow-[0_0_18px_rgba(236,72,153,0.28)]",
      trend: expenseDiff
        ? {
            icon: expenseDiff.pct >= 0 ? <FaArrowUp className="text-[10px]" /> : <FaArrowDown className="text-[10px]" />,
            label: `${expenseDiff.pct >= 0 ? "+" : "-"}${expenseDiff.rounded}% vs last month`,
            colorClass:
              expenseDiff.pct > 0
                ? "text-rose-500 dark:text-pink-400"
                : "text-emerald-600 dark:text-emerald-400",
          }
        : {
            label: "Current month spending",
            colorClass: "text-rose-500 dark:text-pink-400",
          },
    },
    {
      title: "Total Income",
      numericValue: totalIncome,
      formatValue: formatCurrency,
      icon: <FaArrowUp />,
      iconClassName:
        "bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.28)]",
      trend: {
        label: totalIncome > 0 ? "Configured monthly income" : "Set income in Profile",
        colorClass: "text-emerald-600 dark:text-emerald-400",
      },
    },
    {
      title: "Total Savings",
      numericValue: savings,
      formatValue: formatCurrency,
      icon: <FaBullseye />,
      iconClassName:
        "bg-purple-500/15 text-purple-600 dark:bg-purple-500/25 dark:text-purple-200 shadow-[0_0_18px_rgba(168,85,247,0.3)]",
      trend: {
        label:
          savingsRate !== null
            ? `${savingsRate}% of monthly income saved`
            : "Add income to track savings rate",
        colorClass:
          savings >= 0
            ? "text-emerald-600 dark:text-emerald-400"
            : "text-rose-500 dark:text-pink-400",
      },
    },
  ];

  return (
    <section
      aria-label="Financial summary"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card, index) => (
        <SummaryCard
          key={card.title}
          title={card.title}
          numericValue={card.numericValue}
          formatValue={card.formatValue}
          featured={card.featured}
          icon={card.icon}
          iconClassName={card.iconClassName}
          trend={card.trend}
          delay={index * 0.05}
        />
      ))}
    </section>
  );
}
