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
    <section id="features" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-indigo">Features</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Everything You Need to Manage Your Money
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Powerful tools designed to make everyday financial management simple.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: FeatureIcon, title, text }, index) => (
            <Motion.article
              key={title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.06 }}
              className="group rounded-3xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-1 hover:border-indigo-100 hover:bg-white hover:shadow-xl"
            >
              <span className="inline-flex rounded-2xl bg-white p-4 text-xl text-brand-indigo shadow-sm transition group-hover:bg-brand-indigo group-hover:text-white">
                {createElement(FeatureIcon, { className: "h-full w-full" })}
              </span>
              <h3 className="mt-6 text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
