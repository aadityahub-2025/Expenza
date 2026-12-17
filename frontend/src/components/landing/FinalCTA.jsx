import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function FinalCTA({ isAuthenticated }) {
  return (
    <section className="bg-[#080b1d] px-5 pb-20 lg:px-8 lg:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-violet-400/30 bg-gradient-to-br from-indigo-600/80 via-violet-600/80 to-purple-700/80 px-6 py-16 text-center text-white shadow-[0_24px_80px_rgba(124,58,237,0.35)] backdrop-blur-2xl sm:px-12 lg:py-20">
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:36px_36px]" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Your Journey Towards Smarter Money Management Starts Here.
          </h2>
          <p className="mt-5 text-base text-indigo-100 sm:text-lg">
            Take the first step toward better financial organization with Expenza.
          </p>
          <Link
            to={isAuthenticated ? "/dashboard" : "/register"}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-indigo-700 shadow-xl transition hover:-translate-y-0.5"
          >
            {isAuthenticated ? "Open Dashboard" : "Create Your Free Account"}
            <FaArrowRight />
          </Link>
          {!isAuthenticated && (
            <p className="mt-5 text-sm text-indigo-100">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-white underline underline-offset-4">
                Sign In
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
