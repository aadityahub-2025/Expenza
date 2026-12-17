import { FaMoon, FaSun, FaBars } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function TopNavbar({ onMenuClick }) {
  const { user } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 py-4 backdrop-blur-xl dark:border-slate-800 dark:bg-brand-card/90 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-xl border border-slate-200 p-3 text-slate-500 lg:hidden dark:border-slate-700 dark:text-slate-300"
        >
          <FaBars />
        </button>
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Expenza workspace</p>
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">{user?.name || "User"}</h2>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label={isDarkMode ? "Use light theme" : "Use dark theme"}
          className="rounded-xl border border-slate-200 p-3 text-slate-500 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
        <div
          aria-label={`${user?.name || "User"} profile`}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-indigo text-sm font-bold text-white"
        >
          {(user?.name || "U").slice(0, 1).toUpperCase()}
        </div>
      </div>
    </header>
  );
}
