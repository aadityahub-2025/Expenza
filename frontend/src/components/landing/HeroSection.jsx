import { Link } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import DashboardPreview from "./DashboardPreview";

export default function HeroSection({ isAuthenticated }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#070a19] via-[#0d102b] to-[#120d2f] pt-28"
    >
      <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-violet-600/30 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 top-32 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/20 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-10 lg:grid-cols-[0.84fr_1.16fr] lg:px-8 lg:pb-28">
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
        >
          <span className="inline-flex rounded-full border border-violet-400/30 bg-violet-500/15 px-4 py-1.5 text-xs font-semibold text-violet-200 backdrop-blur-md">
            Intelligent personal finance
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Take Control of Your Money.{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Build Your Financial Future.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Track expenses, manage category budgets, understand your spending habits, and get AI-powered insights—all inside one futuristic glassmorphism dashboard.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to={isAuthenticated ? "/dashboard" : "/register"}
              className="glass-btn-primary rounded-full px-7 py-3.5"
            >
              {isAuthenticated ? "Open Dashboard" : "Get Started Free"}
              <FaArrowRight />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-violet-400/40 hover:bg-white/10 hover:text-white"
            >
              <FaPlay className="text-xs" /> Explore Features
            </a>
          </div>
          <p className="mt-5 text-xs text-slate-400 sm:text-sm">
            OTP-verified accounts. Real-time charts. User-scoped MongoDB storage.
          </p>
        </Motion.div>

        <div className="relative">
          <div className="absolute -left-6 top-14 hidden rounded-2xl border border-white/15 bg-[#16183b]/80 p-4 shadow-xl backdrop-blur-xl sm:block">
            <p className="text-xs text-slate-400">Savings this month</p>
            <p className="mt-1 text-lg font-bold text-emerald-400">₹42,150</p>
          </div>
          <DashboardPreview />
          <Motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 right-5 hidden rounded-2xl border border-violet-400/35 bg-[#1b1644]/85 p-4 shadow-[0_0_28px_rgba(139,92,246,0.35)] backdrop-blur-xl sm:block"
          >
            <p className="text-xs text-slate-300">Monthly budget</p>
            <p className="mt-1 text-lg font-bold text-violet-300">70% On Track</p>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
