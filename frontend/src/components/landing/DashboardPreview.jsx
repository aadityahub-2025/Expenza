import { motion as Motion, useReducedMotion } from "framer-motion";
import { LuArrowDownRight, LuArrowUpRight, LuSparkles, LuWallet } from "react-icons/lu";

const summaryCards = [
  { label: "Total Balance", value: "₹42,150", trend: "+8.4%", income: true },
  { label: "Total Income", value: "₹75,000", trend: "Monthly", income: true },
  { label: "Total Expenses", value: "₹32,850", trend: "-4.2%", income: false },
];

const transactions = [
  { name: "Monthly groceries", category: "Food", amount: "-₹3,420" },
  { name: "Electricity bill", category: "Bills", amount: "-₹2,180" },
  { name: "Metro pass", category: "Transport", amount: "-₹1,200" },
];

export default function DashboardPreview({ compact = false }) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.45 }}
      className={`bento-card ${compact ? "p-4" : "p-5 sm:p-6"}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#059669] dark:text-[#34D399]">
            Sample Bento Workspace
          </p>
          <h3 className="mt-0.5 text-base font-bold text-[#0F172A] dark:text-[#F9FAFB]">
            Financial Overview
          </h3>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#059669] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#34D399]">
          <LuWallet />
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]"
          >
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">{card.label}</p>
            <p className="mt-1 text-lg font-bold tabular-nums text-[#0F172A] dark:text-[#F9FAFB]">
              {card.value}
            </p>
            <p
              className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold ${
                card.income
                  ? "text-[#16A34A] dark:text-[#22C55E]"
                  : "text-[#DC2626] dark:text-[#F87171]"
              }`}
            >
              {card.income ? <LuArrowUpRight className="text-xs" /> : <LuArrowDownRight className="text-xs" />}
              {card.trend}
            </p>
          </div>
        ))}
      </div>

      <div className={`mt-4 grid gap-4 ${compact ? "" : "lg:grid-cols-[1.4fr_0.6fr]"}`}>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
                Income vs Expenses
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">Last 6 months</p>
            </div>
            <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-[#059669] dark:text-[#34D399]">
              +18.9%
            </span>
          </div>
          <svg
            viewBox="0 0 480 150"
            role="img"
            aria-label="Illustrative income and expense chart"
            className="mt-3 w-full"
          >
            <defs>
              <linearGradient id="minimalIncomeArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" stopOpacity=".28" />
                <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 112 C70 92 120 105 180 74 S300 84 360 44 S430 52 480 22 L480 150 L0 150 Z"
              fill="url(#minimalIncomeArea)"
            />
            <Motion.path
              d="M0 112 C70 92 120 105 180 74 S300 84 360 44 S430 52 480 22"
              fill="none"
              stroke="#22C55E"
              strokeWidth="3"
              strokeLinecap="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.85 }}
            />
            <path
              d="M0 135 C80 128 130 132 200 112 S320 118 380 94 S440 98 480 80"
              fill="none"
              stroke="#F87171"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {!compact && (
          <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#34D399]">
              <LuSparkles />
              <span>AI Insight</span>
            </div>
            <p className="mt-2 text-xs font-semibold leading-relaxed text-[#0F172A] dark:text-[#F9FAFB]">
              Spending stays well within your 50/30/20 savings target.
            </p>
            <div className="mt-4">
              <div className="flex justify-between text-[11px] text-[#64748B] dark:text-[#9CA3AF]">
                <span>Budget used</span>
                <span className="tabular-nums font-semibold">70%</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-white/[0.08]">
                <div className="h-full w-[70%] rounded-full bg-[#10B981]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {!compact && (
        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9CA3AF]">
            Recent activity
          </p>
          <div className="divide-y divide-[#E2E8F0] dark:divide-white/[0.06]">
            {transactions.map((transaction) => (
              <div
                key={transaction.name}
                className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
                    {transaction.name}
                  </p>
                  <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF]">
                    {transaction.category}
                  </p>
                </div>
                <p className="text-xs font-semibold tabular-nums text-[#DC2626] dark:text-[#F87171]">
                  {transaction.amount}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Motion.div>
  );
}
