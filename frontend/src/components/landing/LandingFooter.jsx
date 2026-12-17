import { Link } from "react-router-dom";

export default function LandingFooter() {
  return (
    <footer
      id="about"
      className="scroll-mt-24 border-t border-[#E2E8F0] bg-white dark:border-white/[0.08] dark:bg-[#0B0F19]"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1.4fr_0.6fr_0.6fr] lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#059669] text-base font-bold text-white dark:bg-[#10B981] dark:text-[#042117]">
              E
            </span>
            <span className="text-lg font-bold text-[#0F172A] dark:text-[#F9FAFB]">
              Expenza
            </span>
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#64748B] dark:text-[#9CA3AF]">
            A modern personal finance platform for tracking expenses, managing budgets, and understanding your money.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB]">Product</h2>
          <div className="mt-3 flex flex-col gap-2.5 text-sm text-[#64748B] dark:text-[#9CA3AF]">
            <a href="#features" className="hover:text-[#059669] dark:hover:text-[#34D399]">Features</a>
            <a href="#how-it-works" className="hover:text-[#059669] dark:hover:text-[#34D399]">How It Works</a>
            <a href="#benefits" className="hover:text-[#059669] dark:hover:text-[#34D399]">Benefits</a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB]">Account</h2>
          <div className="mt-3 flex flex-col gap-2.5 text-sm text-[#64748B] dark:text-[#9CA3AF]">
            <Link to="/login" className="hover:text-[#059669] dark:hover:text-[#34D399]">Sign In</Link>
            <Link to="/register" className="hover:text-[#059669] dark:hover:text-[#34D399]">Sign Up</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[#E2E8F0] py-5 text-center text-xs text-[#64748B] dark:border-white/[0.08] dark:text-[#9CA3AF]">
        © {new Date().getFullYear()} Expenza. All rights reserved.
      </div>
    </footer>
  );
}
