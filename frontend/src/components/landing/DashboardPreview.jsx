import { motion as Motion, useReducedMotion } from "framer-motion";
import { FaArrowDown, FaArrowUp, FaEllipsisH } from "react-icons/fa";

const summaryCards = [
  { label: "Monthly income", value: "₹85,000", trend: "+8.2%", positive: true },
  { label: "Monthly expenses", value: "₹42,750", trend: "-3.4%", positive: true },
  { label: "Savings", value: "₹42,250", trend: "+12.6%", positive: true },
];

const transactions = [
  { name: "Monthly groceries", category: "Food", amount: "-₹3,420" },
  { name: "Electricity bill", category: "Bills", amount: "-₹2,180" },
  { name: "Salary credit", category: "Income", amount: "+₹85,000", income: true },
];

export default function DashboardPreview({ compact = false }) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.65 }}
      className={`relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/90 shadow-[0_30px_80px_rgba(53,33,168,0.18)] backdrop-blur-xl ${
        compact ? "p-3 sm:p-5" : "p-4 sm:p-6"
      }`}
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-indigo">Demo preview</p>
          <h3 className="mt-1 text-lg font-bold text-slate-900">Financial overview</h3>
        </div>
        <span aria-hidden="true" className="rounded-xl bg-slate-100 p-3 text-slate-500">
          <FaEllipsisH />
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {summaryCards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs text-slate-500">{card.label}</p>
            <p className="mt-2 text-xl font-bold text-slate-900">{card.value}</p>
            <p className={`mt-2 inline-flex items-center gap-1 text-xs font-semibold ${card.positive ? "text-emerald-600" : "text-rose-500"}`}>
              {card.positive ? <FaArrowUp /> : <FaArrowDown />}
              {card.trend}
            </p>
          </div>
        ))}
      </div>

      <div className={`mt-4 grid gap-4 ${compact ? "" : "lg:grid-cols-[1.35fr_0.65fr]"}`}>
        <div className="rounded-2xl border border-slate-100 bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-800">Cash flow</p>
              <p className="text-xs text-slate-400">Last 6 months</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">+19%</span>
          </div>
          <svg viewBox="0 0 480 170" role="img" aria-label="Illustrative income and expense chart" className="mt-4 w-full">
            <defs>
              <linearGradient id="previewArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5B45E8" stopOpacity=".28" />
                <stop offset="100%" stopColor="#5B45E8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 145 C55 130 78 138 118 104 S190 120 235 82 S310 96 350 50 S420 65 480 22 L480 170 L0 170 Z" fill="url(#previewArea)" />
            <Motion.path
              d="M0 145 C55 130 78 138 118 104 S190 120 235 82 S310 96 350 50 S420 65 480 22"
              fill="none"
              stroke="#5B45E8"
              strokeWidth="5"
              strokeLinecap="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 1.1 }}
            />
            <path d="M0 155 C70 148 105 152 150 138 S215 148 265 125 S345 132 390 105 S450 112 480 92" fill="none" stroke="#16C784" strokeWidth="3" strokeDasharray="7 8" />
          </svg>
        </div>

        {!compact && (
          <div className="rounded-2xl border border-slate-100 bg-white p-4">
            <p className="text-sm font-semibold text-slate-800">Budget progress</p>
            <div className="mt-5 flex items-center justify-center">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[conic-gradient(#5B45E8_0_68%,#e2e8f0_68%_100%)]">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-center">
                  <span className="text-lg font-bold text-slate-900">68%</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">₹42,750 of ₹63,000 used</p>
          </div>
        )}
      </div>

      {!compact && (
        <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-800">Recent transactions</p>
            <span className="text-xs font-semibold text-brand-indigo">View all</span>
          </div>
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div key={transaction.name} className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 first:border-0 first:pt-0">
                <div>
                  <p className="text-sm font-medium text-slate-800">{transaction.name}</p>
                  <p className="text-xs text-slate-400">{transaction.category}</p>
                </div>
                <p className={`text-sm font-semibold ${transaction.income ? "text-emerald-600" : "text-slate-700"}`}>{transaction.amount}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Motion.div>
  );
}
