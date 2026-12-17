import { Link } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { LuArrowRight, LuPlay } from "react-icons/lu";
import DashboardPreview from "./DashboardPreview";

export default function HeroSection({ isAuthenticated }) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative scroll-mt-20 overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[0.86fr_1.14fr] lg:px-8">
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.45 }}
        >
          <span className="inline-flex rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-[#059669] dark:text-[#34D399]">
            Personal Finance SaaS
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.12] tracking-tight text-[#0F172A] dark:text-[#F9FAFB] sm:text-5xl">
            Take Control of Your Money.{" "}
            <span className="text-[#059669] dark:text-[#10B981]">
              Build Lasting Clarity.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#64748B] dark:text-[#9CA3AF] sm:text-lg">
            Track daily expenses, set category budgets, inspect cash-flow analytics, and review AI insights in one clean Bento workspace.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to={isAuthenticated ? "/dashboard" : "/register"}
              className="fintech-btn-primary px-6 py-3"
            >
              {isAuthenticated ? "Open Dashboard" : "Get Started Free"}
              <LuArrowRight />
            </Link>
            <a href="#features" className="fintech-btn-secondary px-6 py-3">
              <LuPlay className="text-xs" /> Explore Features
            </a>
          </div>
          <p className="mt-4 text-xs text-[#64748B] dark:text-[#9CA3AF]">
            Email OTP verified accounts · User-scoped MongoDB persistence
          </p>
        </Motion.div>

        <div>
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
