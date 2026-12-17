import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LuShieldCheck } from "react-icons/lu";
import { useAuth } from "../context/AuthContext";
import Illustration from "../components/Illustration";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);

  const navigate = useNavigate();
  const { sendOtp, verifyLogin } = useAuth();

  useEffect(() => {
    if (resendSeconds <= 0) return;

    const timer = setTimeout(() => {
      setResendSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendSeconds]);

  const requestOtp = async () => {
    const data = await sendOtp({ email, password, purpose: "login" });
    setShowOtpForm(true);
    setResendSeconds(data.retryAfterSeconds || 30);
    setOtpInput("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !password) {
      setErrorMsg("Please enter your email and password.");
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
      await verifyLogin({ email, password, otp: otpInput });
      navigate("/dashboard");
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fintech-canvas flex min-h-screen text-[#0F172A] dark:text-[#F9FAFB]">
      {/* Left Minimalist Brand Panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-[#E2E8F0] bg-[#111827] p-12 text-[#F9FAFB] dark:border-white/[0.08] lg:flex">
        <Illustration
          name="login-hero"
          alt="Secure finance dashboard with a rising chart and rupee coins"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F19]/95 via-[#111827]/90 to-[#0B0F19]/95" />

        <Link to="/" className="relative z-10 flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B981] text-base font-bold text-[#042117]">
            E
          </span>
          <span className="text-lg font-bold tracking-tight text-[#F9FAFB]">Expenza</span>
        </Link>

        <div className="relative z-10 mb-14 max-w-md rounded-2xl border border-white/[0.08] bg-white/[0.04] p-7 backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-[#34D399]">
            <LuShieldCheck className="text-sm" />
            Email OTP Verified
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-snug text-[#F9FAFB]">
            Calm, structured clarity for your personal finances.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
            Track expenses, enforce category budgets, and monitor real-time cash flow in one minimalist Bento workspace.
          </p>
        </div>

        <div className="relative z-10 text-xs text-[#9CA3AF]">
          © {new Date().getFullYear()} Expenza
        </div>
      </div>

      {/* Right Auth Card */}
      <div className="flex w-full flex-col justify-center px-5 py-10 sm:px-12 lg:w-1/2 lg:px-20">
        <div className="bento-card mx-auto w-full max-w-md p-7 sm:p-9">
          <Link to="/" className="mb-6 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#059669] text-base font-bold text-white dark:bg-[#10B981] dark:text-[#042117]">
              E
            </span>
            <span className="text-lg font-bold text-[#0F172A] dark:text-[#F9FAFB]">
              Expenza
            </span>
          </Link>

          <h2 className="text-2xl font-bold text-[#0F172A] dark:text-[#F9FAFB]">
            Sign in
          </h2>
          <p className="mt-1 mb-6 text-sm text-[#64748B] dark:text-[#9CA3AF]">
            Welcome back — enter your credentials to receive an OTP.
          </p>

          {errorMsg && (
            <div className="mb-5 rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-sm text-[#DC2626] dark:text-[#F87171]">
              {errorMsg}
            </div>
          )}

          {!showOtpForm ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="fintech-input"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="fintech-input"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="fintech-btn-primary mt-2 w-full py-3"
              >
                {isLoading ? "Sending OTP..." : "Sign in"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-[#059669] dark:text-[#34D399]">
                We sent a 6-digit OTP to <span className="font-semibold">{email}</span>. Please enter it below.
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
                  Verification Code
                </label>
                <input
                  type="text"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
                  className="fintech-input py-3 text-center text-2xl font-bold tracking-[0.4em] tabular-nums"
                  placeholder="000000"
                  maxLength="6"
                  required
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowOtpForm(false)}
                  className="fintech-btn-secondary w-1/3"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="fintech-btn-primary w-2/3"
                >
                  {isLoading ? "Verifying..." : "Verify & Sign in"}
                </button>
              </div>

              <div className="pt-1 text-center">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={isLoading || resendSeconds > 0}
                  className="text-xs font-semibold text-[#059669] transition hover:underline disabled:cursor-not-allowed disabled:opacity-45 dark:text-[#34D399]"
                >
                  {resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : "Resend OTP"}
                </button>
              </div>
            </form>
          )}

          <p className="mt-6 text-center text-xs text-[#64748B] dark:text-[#9CA3AF] sm:text-sm">
            New here?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#059669] hover:underline dark:text-[#34D399]"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
