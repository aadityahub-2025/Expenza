import { Link } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import DashboardPreview from "./DashboardPreview";

export default function HeroSection({ isAuthenticated }) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative scroll-mt-20 overflow-hidden bg-slate-50 pt-28">
      <div className="pointer-events-none absolute left-[-12rem] top-24 h-80 w-80 rounded-full bg-indigo-200/50 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10rem] top-40 h-96 w-96 rounded-full bg-purple-200/50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-10 lg:grid-cols-[0.82fr_1.18fr] lg:px-8 lg:pb-28">
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65 }}
        >
          <span className="inline-flex rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-brand-indigo shadow-sm">
            Intelligent personal finance
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Take Control of Your Money.{" "}
            <span className="bg-gradient-to-r from-brand-indigo to-brand-purple bg-clip-text text-transparent">
              Build Your Financial Future.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Track expenses, manage budgets, understand your spending habits, and make smarter financial decisions—all from one intelligent platform.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to={isAuthenticated ? "/dashboard" : "/register"}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-indigo px-6 py-3.5 font-semibold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              {isAuthenticated ? "Open Dashboard" : "Get Started Free"}
              <FaArrowRight />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-brand-indigo"
            >
              <FaPlay className="text-xs" /> Explore Features
            </a>
          </div>
          <p className="mt-5 text-sm text-slate-500">Simple setup. Clear insights. Your financial data stays user-scoped.</p>
        </Motion.div>

        <div className="relative">
          <div className="absolute -left-6 top-16 hidden rounded-2xl border border-white bg-white p-4 shadow-xl sm:block">
            <p className="text-xs text-slate-500">Savings this month</p>
            <p className="mt-1 text-lg font-bold text-emerald-600">₹42,250</p>
          </div>
          <DashboardPreview />
          <Motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 right-5 hidden rounded-2xl border border-indigo-100 bg-white p-4 shadow-xl sm:block"
          >
            <p className="text-xs text-slate-500">Budget remaining</p>
            <p className="mt-1 text-lg font-bold text-brand-indigo">₹20,250</p>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
