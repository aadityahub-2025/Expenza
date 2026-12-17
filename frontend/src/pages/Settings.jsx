import { FaChevronDown } from "react-icons/fa";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import {
  getCurrencyPreference,
  setCurrencyPreference,
} from "../utils/formatCurrency";

export default function Settings() {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [currency, setCurrency] = useState(getCurrencyPreference);
  const [language, setLanguage] = useState(
    () => localStorage.getItem("language") || "English"
  );

  const handleCurrencyChange = (event) => {
    const nextCurrency = event.target.value;
    setCurrency(nextCurrency);
    setCurrencyPreference(nextCurrency);
  };

  const handleLanguageChange = (event) => {
    const nextLanguage = event.target.value;
    setLanguage(nextLanguage);
    localStorage.setItem("language", nextLanguage);
    document.documentElement.lang = nextLanguage === "Hindi" ? "hi" : "en";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          Customize theme, display currency, and preferences.
        </p>
      </div>

      <div className="glass-card max-w-3xl divide-y divide-slate-200/70 dark:divide-white/10">
        {/* Dark Glass Theme */}
        <div className="flex items-center justify-between gap-4 p-6">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Dark Glassmorphism Theme
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Toggle between dark navy aurora glass and light frosted mode.
            </p>
          </div>
          <button
            type="button"
            aria-label="Toggle dark mode"
            onClick={toggleDarkMode}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              isDarkMode
                ? "bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.45)]"
                : "bg-slate-300"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                isDarkMode ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Currency */}
        <div className="p-6">
          <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">
            Currency
          </h3>
          <div className="relative max-w-sm">
            <select
              value={currency}
              onChange={handleCurrencyChange}
              aria-label="Display currency"
              className="glass-input appearance-none pr-10 dark:bg-[#191c3d]"
            >
              <option value="INR" className="dark:bg-[#141634]">
                ₹ Indian Rupee
              </option>
              <option value="USD" className="dark:bg-[#141634]">
                $ US Dollar
              </option>
              <option value="EUR" className="dark:bg-[#141634]">
                € Euro
              </option>
              <option value="GBP" className="dark:bg-[#141634]">
                £ British Pound
              </option>
            </select>
            <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
          </div>
        </div>

        {/* Language */}
        <div className="p-6">
          <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">
            Language
          </h3>
          <div className="relative mb-2 max-w-sm">
            <select
              value={language}
              onChange={handleLanguageChange}
              aria-label="Display language"
              className="glass-input appearance-none pr-10 dark:bg-[#191c3d]"
            >
              <option className="dark:bg-[#141634]">English</option>
              <option className="dark:bg-[#141634]">Spanish</option>
              <option className="dark:bg-[#141634]">Hindi</option>
            </select>
            <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-400">
            Language preference is saved; UI translations are not yet available.
          </p>
        </div>
      </div>
    </div>
  );
}
