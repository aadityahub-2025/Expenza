import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function FinalCTA({ isAuthenticated }) {
  return (
    <section className="bg-white px-5 pb-20 lg:px-8 lg:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-indigo to-brand-purple px-6 py-16 text-center text-white shadow-2xl shadow-indigo-200 sm:px-12 lg:py-20">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:36px_36px]" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Your Journey Towards Smarter Money Management Starts Here.
          </h2>
          <p className="mt-5 text-lg text-indigo-100">
            Take the first step toward better financial organization with Expenza.
          </p>
          <Link
            to={isAuthenticated ? "/dashboard" : "/register"}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-indigo shadow-xl transition hover:-translate-y-0.5"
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
