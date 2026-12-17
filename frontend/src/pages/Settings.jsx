import { LuChevronDown } from "react-icons/lu";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import BentoCard from "../components/ui/BentoCard";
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
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[#0F172A] dark:text-[#F9FAFB] sm:text-2xl">
          Settings
        </h1>
        <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF] sm:text-sm">
          Theme appearance, currency display, and language preferences.
        </p>
      </div>

      <BentoCard className="max-w-3xl divide-y divide-[#E2E8F0] dark:divide-white/[0.08]">
        {/* Theme */}
        <div className="flex items-center justify-between gap-4 p-6">
          <div>
            <h3 className="font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
              Dark Mode
            </h3>
            <p className="text-sm text-[#64748B] dark:text-[#9CA3AF]">
              Switch between #0B0F19 dark fintech mode and crisp light mode.
            </p>
          </div>
          <button
            type="button"
            aria-label="Toggle dark mode"
            onClick={toggleDarkMode}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              isDarkMode ? "bg-[#10B981]" : "bg-slate-300"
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
          <h3 className="mb-2 font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
            Currency
          </h3>
          <div className="relative max-w-sm">
            <select
              value={currency}
              onChange={handleCurrencyChange}
              aria-label="Display currency"
              className="fintech-input appearance-none pr-10 dark:bg-[#111827]"
            >
              <option value="INR" className="dark:bg-[#151D2B]">
                ₹ Indian Rupee
              </option>
              <option value="USD" className="dark:bg-[#151D2B]">
                $ US Dollar
              </option>
              <option value="EUR" className="dark:bg-[#151D2B]">
                € Euro
              </option>
              <option value="GBP" className="dark:bg-[#151D2B]">
                £ British Pound
              </option>
            </select>
            <LuChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-[#64748B] dark:text-[#9CA3AF]" />
          </div>
        </div>

        {/* Language */}
        <div className="p-6">
          <h3 className="mb-2 font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
            Language
          </h3>
          <div className="relative mb-2 max-w-sm">
            <select
              value={language}
              onChange={handleLanguageChange}
              aria-label="Display language"
              className="fintech-input appearance-none pr-10 dark:bg-[#111827]"
            >
              <option className="dark:bg-[#151D2B]">English</option>
              <option className="dark:bg-[#151D2B]">Spanish</option>
              <option className="dark:bg-[#151D2B]">Hindi</option>
            </select>
            <LuChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-[#64748B] dark:text-[#9CA3AF]" />
          </div>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
            Language preference is saved; UI translations are not yet available.
          </p>
        </div>
      </BentoCard>
    </div>
  );
}
