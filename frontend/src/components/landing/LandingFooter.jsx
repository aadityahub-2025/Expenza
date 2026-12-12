import { Link } from "react-router-dom";
import Illustration from "../Illustration";

export default function LandingFooter() {
  return (
    <footer id="about" className="scroll-mt-24 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.4fr_0.6fr_0.6fr] lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <Illustration name="logo" alt="Expenza" publicFile loading="lazy" className="h-10 w-10 rounded-xl" />
            <span className="text-xl font-bold text-slate-900">Expenza</span>
          </Link>
          <p className="mt-4 max-w-md leading-7 text-slate-600">
            A modern personal finance platform for tracking expenses, managing budgets, and understanding your money.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-slate-900">Product</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
            <a href="#features" className="hover:text-brand-indigo">Features</a>
            <a href="#how-it-works" className="hover:text-brand-indigo">How It Works</a>
            <a href="#benefits" className="hover:text-brand-indigo">Benefits</a>
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-slate-900">Account</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
            <Link to="/login" className="hover:text-brand-indigo">Sign In</Link>
            <Link to="/register" className="hover:text-brand-indigo">Sign Up</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Expenza. All rights reserved.
      </div>
    </footer>
  );
}
