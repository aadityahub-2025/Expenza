import { Link } from "react-router-dom";

export default function LandingFooter() {
  return (
    <footer id="about" className="scroll-mt-24 border-t border-white/10 bg-[#060916]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.4fr_0.6fr_0.6fr] lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 text-lg font-bold text-white">
              E
            </span>
            <span className="text-xl font-bold text-white">Expenza</span>
          </Link>
          <p className="mt-4 max-w-md leading-7 text-slate-400">
            A modern personal finance platform for tracking expenses, managing budgets, and understanding your money.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-white">Product</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <a href="#features" className="hover:text-violet-300">Features</a>
            <a href="#how-it-works" className="hover:text-violet-300">How It Works</a>
            <a href="#benefits" className="hover:text-violet-300">Benefits</a>
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-white">Account</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/login" className="hover:text-violet-300">Sign In</Link>
            <Link to="/register" className="hover:text-violet-300">Sign Up</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Expenza. All rights reserved.
      </div>
    </footer>
  );
}
