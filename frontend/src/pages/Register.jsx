import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Illustration from "../components/Illustration";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [showOtpForm, setShowOtpForm] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);

  const navigate = useNavigate();
  const { sendOtp, verifyRegister } = useAuth();

  useEffect(() => {
    if (resendSeconds <= 0) return;

    const timer = setTimeout(() => {
      setResendSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendSeconds]);

  const requestOtp = async () => {
    const data = await sendOtp({ name, email, purpose: "register" });
    setShowOtpForm(true);
    setResendSeconds(data.retryAfterSeconds || 30);
    setOtpInput("");
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name || !email || !password) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    setIsLoading(true);
    try {
      await requestOtp();
    } catch (err) {
      setErrorMsg(err.message || "Failed to send OTP email.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendSeconds > 0) return;
    setErrorMsg("");
    setIsLoading(true);

    try {
      await requestOtp();
    } catch (err) {
      setErrorMsg(err.message || "Failed to resend OTP email.");
      if (err.retryAfterSeconds) setResendSeconds(err.retryAfterSeconds);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!otpInput || otpInput.length !== 6) {
      setErrorMsg("Please enter the 6-digit OTP.");
      return;
    }

    setIsLoading(true);
    try {
      await verifyRegister({
        name,
        email,
        password,
        monthly_income: monthlyIncome,
        otp: otpInput,
      });
      navigate("/dashboard");
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen bg-[#070a19] text-white">
      {/* Aurora background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 bottom-12 h-96 w-96 rounded-full bg-violet-600/30 blur-[130px]" />
        <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-indigo-600/25 blur-[130px]" />
      </div>

      {/* Left Hero Panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-white/10 p-12 lg:flex">
        <Illustration
          name="register-hero"
          alt="A growing financial tree emerging from a wallet"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#080b1d]/90 via-[#1b1245]/75 to-[#311663]/75" />

        <Link to="/" className="relative z-10 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 text-lg font-bold text-white shadow-[0_0_24px_rgba(139,92,246,0.5)]">
            E
          </span>
          <span className="text-xl font-bold tracking-wide text-white">Expenza</span>
        </Link>

        <div className="relative z-10 mb-16 max-w-lg rounded-3xl border border-white/15 bg-[#121433]/60 p-8 backdrop-blur-2xl">
          <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
            Smart Personal Finance
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-white">
            Build lasting financial clarity from day one.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Track expenses, set monthly category budgets, and get instant AI-driven spending predictions.
          </p>
        </div>

        <div className="relative z-10 text-xs font-medium text-slate-400">
          © {new Date().getFullYear()} Expenza
        </div>
      </div>

      {/* Right Glass Auth Panel */}
      <div className="relative z-10 flex w-full flex-col justify-center px-6 py-10 sm:px-12 lg:w-1/2 lg:px-20">
        <div className="mx-auto w-full max-w-md rounded-3xl border border-white/15 bg-[#131532]/70 p-7 shadow-[0_24px_60px_rgba(3,5,20,0.6)] backdrop-blur-2xl sm:p-9">
          <Link to="/" className="mb-6 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-base font-bold text-white">
              E
            </span>
            <span className="text-lg font-bold text-white">Expenza</span>
          </Link>

          <h2 className="text-2xl font-bold text-white sm:text-3xl">Create an account</h2>
          <p className="mt-1.5 mb-6 text-sm text-slate-300/80">
            Sign up to get started with Expenza.
          </p>

          {errorMsg && (
            <div className="mb-5 rounded-xl border border-rose-400/30 bg-rose-500/15 p-3 text-sm text-rose-200">
              {errorMsg}
            </div>
          )}

          {!showOtpForm ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white/[0.09] focus:ring-2 focus:ring-violet-400/25"
                  placeholder="Aaditya"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white/[0.09] focus:ring-2 focus:ring-violet-400/25"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white/[0.09] focus:ring-2 focus:ring-violet-400/25"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Monthly Income (₹){" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <input
                  type="number"
                  min="0"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white/[0.09] focus:ring-2 focus:ring-violet-400/25"
                  placeholder="e.g. 75000"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="glass-btn-primary mt-2 w-full py-3"
              >
                {isLoading ? "Sending OTP..." : "Send OTP"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="rounded-xl border border-violet-400/30 bg-violet-500/15 p-4 text-xs leading-relaxed text-violet-100">
                We&apos;ve sent a 6-digit one-time password to{" "}
                <span className="font-semibold text-white">{email}</span>. Please enter it below to verify your email.
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Verification Code
                </label>
                <input
                  type="text"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-center text-2xl font-bold tracking-[0.45em] text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/25"
                  placeholder="000000"
                  maxLength="6"
                  required
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowOtpForm(false)}
                  className="w-1/3 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="glass-btn-primary w-2/3 py-2.5"
                >
                  {isLoading ? "Verifying..." : "Verify & Sign up"}
                </button>
              </div>

              <div className="pt-1 text-center">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={isLoading || resendSeconds > 0}
                  className="text-xs font-semibold text-violet-300 transition hover:text-white disabled:cursor-not-allowed disabled:text-slate-500"
                >
                  {resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : "Resend OTP"}
                </button>
              </div>
            </form>
          )}

          <p className="mt-7 text-center text-xs text-slate-400 sm:text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-violet-300 transition hover:text-white"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
