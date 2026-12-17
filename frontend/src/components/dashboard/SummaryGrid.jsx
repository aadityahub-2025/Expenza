import { FaPiggyBank, FaWallet, FaMoneyBillTransfer, FaReceipt } from "react-icons/fa6";
import SummaryCard from "../SummaryCard";
import { formatCurrency } from "../../utils/formatCurrency";

const cardStyles = [
  {
    icon: FaWallet,
    accent: "bg-indigo-50 text-brand-indigo dark:bg-indigo-500/15",
    valueColor: "text-slate-950 dark:text-white",
  },
  {
    icon: FaMoneyBillTransfer,
    accent: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15",
    valueColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: FaReceipt,
    accent: "bg-rose-50 text-rose-500 dark:bg-rose-500/15",
    valueColor: "text-rose-500 dark:text-rose-400",
  },
  {
    icon: FaPiggyBank,
    accent: "bg-purple-50 text-purple-600 dark:bg-purple-500/15",
    valueColor: "text-purple-600 dark:text-purple-400",
  },
];

export default function SummaryGrid({
  savings,
  totalIncome,
  totalExpense,
  monthlyExpense,
  budgetRemaining,
}) {
  const cards = [
    {
      title: "Current balance",
      value: savings,
      description: "Monthly income minus this month's expenses",
    },
    {
      title: "Total income",
      value: totalIncome,
      description: "Monthly income configured in your profile",
    },
    {
      title: "Total expenses",
      value: totalExpense,
      description: "All recorded expenses",
    },
    {
      title: "Monthly expenses",
      value: monthlyExpense,
      description:
        budgetRemaining === null
          ? "No budget has been set"
          : `${formatCurrency(budgetRemaining)} budget remaining`,
    },
  ];

  return (
    <section aria-label="Financial summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => {
        const style = cardStyles[index];
        const Icon = style.icon;
        return (
          <SummaryCard
            key={card.title}
            title={card.title}
            value={formatCurrency(card.value)}
            valueColor={style.valueColor}
            icon={<Icon />}
            iconClassName={style.accent}
            description={card.description}
          />
        );
      })}
    </section>
  );
}
