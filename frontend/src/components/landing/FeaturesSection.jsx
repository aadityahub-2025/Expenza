import { createElement } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import {
  FaChartBar,
  FaChartLine,
  FaCoins,
  FaListAlt,
  FaPiggyBank,
  FaWallet,
} from "react-icons/fa";

const features = [
  { icon: FaCoins, title: "Expense Tracking", text: "Track daily spending and organize expenses by category." },
  { icon: FaWallet, title: "Income Management", text: "Set monthly income and understand your cash flow." },
  { icon: FaPiggyBank, title: "Smart Budget Management", text: "Manage spending limits and monitor budget progress." },
  { icon: FaChartBar, title: "Financial Analytics", text: "Visualize income and expenses to spot spending patterns." },
  { icon: FaListAlt, title: "Transaction Management", text: "View, edit, and organize your financial activity." },
  { icon: FaChartLine, title: "Financial Insights", text: "Use summaries and AI-powered insights to guide decisions." },
];

export default function FeaturesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="features" className="scroll-mt-24 bg-[#080b1d] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            Features
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything You Need to Manage Your Money
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Powerful tools designed to make everyday financial management effortless.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: FeatureIcon, title, text }, index) => (
            <Motion.article
              key={title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.05 }}
              className="group rounded-3xl border border-white/10 bg-[#131533]/60 p-7 backdrop-blur-xl transition hover:-translate-y-1 hover:border-violet-400/40 hover:bg-[#191c42]/70 hover:shadow-[0_18px_45px_rgba(124,58,237,0.22)]"
            >
              <span className="inline-flex rounded-2xl border border-violet-400/25 bg-violet-500/15 p-4 text-xl text-violet-300 transition group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-violet-500 group-hover:text-white">
                {createElement(FeatureIcon, { className: "h-full w-full" })}
              </span>
              <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-slate-300/85">{text}</p>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
