import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";

export default function FinalCTA({ isAuthenticated }) {
  return (
    <section className="px-5 py-16 lg:px-8 lg:py-20">
      <div className="bento-card mx-auto max-w-7xl border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-white to-white px-6 py-14 text-center dark:from-emerald-500/[0.12] dark:via-[#151D2B] dark:to-[#151D2B] sm:px-12">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F9FAFB] sm:text-4xl">
            Start Managing Your Money with Clarity.
          </h2>
          <p className="mt-4 text-sm text-[#64748B] dark:text-[#9CA3AF] sm:text-base">
            Take control of expenses, monthly budgets, and savings goals with Expenza.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={isAuthenticated ? "/dashboard" : "/register"}
              className="fintech-btn-primary px-6 py-3"
            >
              {isAuthenticated ? "Open Dashboard" : "Create Free Account"}
              <LuArrowRight />
            </Link>
            {!isAuthenticated && (
              <Link to="/login" className="fintech-btn-secondary px-6 py-3">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
