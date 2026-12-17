import { createElement } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import {
  LuChartColumn,
  LuCoins,
  LuListFilter,
  LuPiggyBank,
  LuTrendingUp,
  LuWallet,
} from "react-icons/lu";

const features = [
  { icon: LuCoins, title: "Expense Tracking", text: "Record daily spending and organize expenses by category." },
  { icon: LuWallet, title: "Income Management", text: "Configure monthly income and understand net cash flow." },
  { icon: LuPiggyBank, title: "Smart Budget Management", text: "Enforce monthly limits and spot overspending early." },
  { icon: LuChartColumn, title: "Financial Analytics", text: "Explore income vs expense curves and category shares." },
  { icon: LuListFilter, title: "Transaction Management", text: "Search, filter, edit, and delete transactions cleanly." },
  { icon: LuTrendingUp, title: "AI Insights & Forecasts", text: "Review 50/30/20 allocation and 3-month spending predictions." },
];

export default function FeaturesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="features" className="scroll-mt-24 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34D399]">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#F9FAFB] sm:text-4xl">
            Everything You Need to Manage Your Money
          </h2>
          <p className="mt-3 text-base text-[#64748B] dark:text-[#9CA3AF]">
            Minimalist tools engineered for everyday financial clarity.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: FeatureIcon, title, text }, index) => (
            <Motion.article
              key={title}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.04 }}
              className="bento-card bento-card-interactive group p-6"
            >
              <span className="inline-flex rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-lg text-[#059669] transition group-hover:bg-[#059669] group-hover:text-white dark:text-[#34D399] dark:group-hover:bg-[#10B981] dark:group-hover:text-[#042117]">
                {createElement(FeatureIcon)}
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#0F172A] dark:text-[#F9FAFB]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-[#9CA3AF]">
                {text}
              </p>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
