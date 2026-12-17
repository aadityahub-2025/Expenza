import { motion as Motion, useReducedMotion } from "framer-motion";
import { FaArrowDown, FaArrowUp, FaMagic, FaWallet } from "react-icons/fa";

const summaryCards = [
  { label: "Total Balance", value: "₹1,24,500", trend: "+8.4%", color: "text-emerald-400", featured: true },
  { label: "Total Expenses", value: "₹32,850", trend: "-4.2%", color: "text-pink-400" },
  { label: "Total Income", value: "₹75,000", trend: "+5.2%", color: "text-emerald-400" },
];

const transactions = [
  { name: "Netflix Subscription", category: "Entertainment", amount: "-₹649" },
  { name: "Zomato Order", category: "Food", amount: "-₹420" },
  { name: "Monthly Salary", category: "Income", amount: "+₹75,000", income: true },
];

export default function DashboardPreview({ compact = false }) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.6 }}
      className={`relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#121434]/75 shadow-[0_30px_90px_rgba(76,29,149,0.4)] backdrop-blur-2xl ${
        compact ? "p-3 sm:p-5" : "p-4 sm:p-6"
      }`}
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-violet-500/25 blur-3xl" />

      <div className="relative mb-5 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
            Glassmorphism Preview
          </p>
          <h3 className="mt-1 text-lg font-bold text-white">Expenza Overview</h3>
        </div>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-violet-300">
          <FaWallet />
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className={`rounded-2xl border p-4 backdrop-blur-xl ${
              card.featured
                ? "border-violet-400/40 bg-gradient-to-br from-violet-500/25 to-indigo-500/15 shadow-[0_0_24px_rgba(139,92,246,0.28)]"
                : "border-white/10 bg-white/[0.05]"
            }`}
          >
            <p className="text-xs text-slate-300">{card.label}</p>
            <p className="mt-1.5 text-lg font-bold text-white">{card.value}</p>
            <p className={`mt-1.5 inline-flex items-center gap-1 text-xs font-semibold ${card.color}`}>
              {card.label === "Total Expenses" ? <FaArrowDown className="text-[10px]" /> : <FaArrowUp className="text-[10px]" />}
              {card.trend}
            </p>
          </div>
        ))}
      </div>

      <div className={`mt-4 grid gap-4 ${compact ? "" : "lg:grid-cols-[1.35fr_0.65fr]"}`}>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Income vs Expenses</p>
              <p className="text-xs text-slate-400">Last 6 months</p>
            </div>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              +18.9%
            </span>
          </div>
          <svg viewBox="0 0 480 160" role="img" aria-label="Illustrative income and expense chart" className="mt-3 w-full">
            <defs>
              <linearGradient id="previewIncomeArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity=".35" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="previewExpenseArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity=".38" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 120 C70 95 120 110 180 78 S300 88 360 48 S430 56 480 24 L480 160 L0 160 Z" fill="url(#previewIncomeArea)" />
            <Motion.path
              d="M0 120 C70 95 120 110 180 78 S300 88 360 48 S430 56 480 24"
              fill="none"
              stroke="#34d399"
              strokeWidth="4"
              strokeLinecap="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 1 }}
            />
            <path d="M0 142 C80 135 130 140 200 120 S320 125 380 100 S440 106 480 86 L480 160 L0 160 Z" fill="url(#previewExpenseArea)" />
            <path d="M0 142 C80 135 130 140 200 120 S320 125 380 100 S440 106 480 86" fill="none" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </div>

        {!compact && (
          <div className="flex flex-col justify-between rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-600/25 to-fuchsia-600/15 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-violet-200">
              <FaMagic />
              <span>AI Insight</span>
            </div>
            <p className="mt-2 text-sm font-bold text-white">
              You&apos;re saving 36% more than last month!
            </p>
            <div className="mt-4">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Monthly Budget</span>
                <span>70%</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-white/10">
                <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-indigo-400 to-violet-400" />
              </div>
            </div>
          </div>
        )}
      </div>

      {!compact && (
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-white">Recent transactions</p>
            <span className="text-xs font-semibold text-violet-300">View all</span>
          </div>
          <div className="space-y-2.5">
            {transactions.map((transaction) => (
              <div key={transaction.name} className="flex items-center justify-between gap-3 border-t border-white/10 pt-2.5 first:border-0 first:pt-0">
                <div>
                  <p className="text-sm font-medium text-white">{transaction.name}</p>
                  <p className="text-xs text-slate-400">{transaction.category}</p>
                </div>
                <p className={`text-sm font-semibold ${transaction.income ? "text-emerald-400" : "text-pink-400"}`}>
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
