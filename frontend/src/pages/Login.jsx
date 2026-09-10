import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import emailjs from "@emailjs/browser";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const ADMIN_EMAIL = "2k25.cs2e.2511570@gmail.com";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);

  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    if (resendSeconds <= 0) return;

    const timer = setTimeout(() => {
      setResendSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendSeconds]);

  const requestOtp = async () => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      throw new Error("EmailJS configuration is missing. Please check the frontend .env file.");
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const templateParams = {
      to_name: email,
      to_email: email,
      otp,
      purpose: "Login verification",
      user_email: email,
      admin_email: ADMIN_EMAIL,
    };

    emailjs.init({ publicKey });
    await emailjs.send(serviceId, templateId, templateParams);

    setGeneratedOtp(otp);
    setShowOtpForm(true);
    setResendSeconds(30);
    setOtpInput("");

    emailjs.send(serviceId, templateId, {
      ...templateParams,
      to_name: "Admin",
      to_email: ADMIN_EMAIL,
      purpose: `User login verification for ${email}`,
    }).catch((error) => {
      console.error("Admin OTP notification failed:", error);
    });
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
      console.error("EmailJS OTP error:", err);
      setErrorMsg(err?.text || err.message || "Failed to send OTP email.");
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
      console.error("EmailJS resend error:", err);
      setErrorMsg(err?.text || err.message || "Failed to resend OTP email.");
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
      if (otpInput !== generatedOtp) {
        throw new Error("Invalid OTP. Please try again.");
      }

      await login(email, password);
      navigate("/");
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-[#3b4de0] text-white p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="flex items-center gap-2 relative z-10">
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3-3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-wide">Expenza</span>
        </div>
        
        <div className="max-w-lg mb-20 relative z-10">
          <h1 className="text-6xl font-bold mb-6 leading-tight">
            Expenza
          </h1>
          <p className="text-indigo-100 text-lg leading-relaxed max-w-md">
            Beautiful, real-time visualisations of every rupee you earn and spend — with AI insights and budgets that actually work.
          </p>
        </div>

        <div className="text-indigo-200 text-sm font-medium relative z-10">
          © 2026 Expenza
        </div>
      </div>

      <div className="flex flex-col justify-center w-full lg:w-1/2 p-8 md:p-12 lg:p-24 bg-white relative">
        <div className="max-w-sm w-full mx-auto">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Sign in</h2>
          <p className="text-slate-500 mb-8">Welcome back — let's manage your money.</p>

          {errorMsg && <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-lg mb-6 text-sm">{errorMsg}</div>}

          {!showOtpForm ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-medium py-2.5 px-4 rounded-lg transition-colors mt-2 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? "Sending OTP..." : "Sign in"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="bg-indigo-50 text-indigo-700 p-4 rounded-lg text-sm mb-6 border border-indigo-100">
                We sent a 6-digit OTP to <span className="font-semibold">{email}</span>. Please enter it below.
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Verification Code</label>
                <input 
                  type="text" 
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
                  className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-center text-2xl tracking-widest outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-300"
                  placeholder="000000"
                  maxLength="6"
                  required
                />
              </div>

              <div className="flex gap-3 mt-4">
                <button 
                  type="button"
                  onClick={() => setShowOtpForm(false)}
                  className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 px-4 rounded-lg transition-colors shadow-sm"
                >
                  Back
                </button>
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-2/3 bg-[#4f46e5] hover:bg-[#4338ca] text-white font-medium py-2.5 px-4 rounded-lg transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Verifying..." : "Verify & Sign in"}
                </button>
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={isLoading || resendSeconds > 0}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500 disabled:text-slate-400 disabled:cursor-not-allowed"
                >
                  {resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : "Resend OTP"}
                </button>
              </div>
            </form>
          )}

          <p className="mt-8 text-center text-sm text-slate-600">
            New here?{' '}
            <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
              Create account
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}
