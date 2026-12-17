import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaBell, FaMoon, FaPlus, FaSearch, FaSun } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useExpense } from "../context/ExpenseContext";
import { getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";
import CategoryIcon from "./CategoryIcon";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
};

export default function TopNavbar({ onMenuClick, onAddExpense, onEditExpense }) {
  const { user } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { expenses, budgets } = useExpense();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const searchInputRef = useRef(null);
  const notifRef = useRef(null);
  const searchBoxRef = useRef(null);

  const firstName = (user?.name || "there").trim().split(/\s+/)[0];
  const monthLabel = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  // Ctrl+K / Cmd+K shortcut for search
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === "Escape") {
        setSearchFocused(false);
        setShowNotifications(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close popovers on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentMonth = getLocalMonthString();

  const budgetAlerts = useMemo(() => {
    const spentByCategory = expenses
      .filter((expense) => expense.date.startsWith(currentMonth))
      .reduce((totals, expense) => {
        totals[expense.category] = (totals[expense.category] || 0) + Number(expense.amount);
        return totals;
      }, {});

    return Object.entries(budgets)
      .filter(([, limit]) => Number(limit) > 0)
      .map(([category, limit]) => {
        const spent = spentByCategory[category] || 0;
        const numLimit = Number(limit);
        return {
          category,
          spent,
          limit: numLimit,
          over: spent > numLimit,
          near: spent >= numLimit * 0.85 && spent <= numLimit,
        };
      })
      .filter((item) => item.over || item.near);
  }, [budgets, currentMonth, expenses]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { matchingExpenses: [], matchingBudgets: [] };

    const matchingExpenses = expenses
      .filter(
        (expense) =>
          expense.title.toLowerCase().includes(q) ||
          expense.category.toLowerCase().includes(q) ||
          expense.date.includes(q)
      )
      .slice(0, 4);

    const matchingBudgets = Object.entries(budgets)
      .filter(([category, limit]) => Number(limit) > 0 && category.toLowerCase().includes(q))
      .slice(0, 3);

    return { matchingExpenses, matchingBudgets };
  }, [budgets, expenses, searchQuery]);

  const hasSearchMatches =
    searchResults.matchingExpenses.length > 0 || searchResults.matchingBudgets.length > 0;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/60 px-4 py-4 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0b0e24]/55 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left Greeting */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            className="rounded-xl border border-slate-200/80 bg-white/80 p-2.5 text-slate-600 backdrop-blur-md dark:border-white/15 dark:bg-white/5 dark:text-slate-200 lg:hidden"
          >
            <FaBars />
          </button>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              {getGreeting()}, {firstName} <span aria-hidden="true">👋</span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              Here&apos;s your financial summary for{" "}
              <span className="font-semibold text-violet-600 dark:text-violet-300">
                {monthLabel}
              </span>
              .
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex flex-1 items-center justify-end gap-2.5 sm:gap-3">
          {/* Search Bar */}
          <div ref={searchBoxRef} className="relative hidden w-full max-w-xs md:block">
            <FaSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search transactions, budgets..."
              aria-label="Search transactions and budgets"
              className="glass-input py-2 pl-9 pr-14 text-xs sm:text-sm"
            />
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-slate-100/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-white/15 dark:bg-white/10 dark:text-slate-300">
              Ctrl K
            </kbd>

            {searchFocused && searchQuery.trim() && (
              <div className="glass-panel absolute left-0 right-0 top-full mt-2 rounded-2xl p-2 z-50">
                {!hasSearchMatches ? (
                  <p className="px-3 py-2 text-xs text-slate-500 dark:text-slate-400">
                    No matching transactions or budgets.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {searchResults.matchingExpenses.map((expense) => (
                      <button
                        key={expense.id}
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          onEditExpense?.(expense);
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition hover:bg-slate-900/5 dark:hover:bg-white/10"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <CategoryIcon category={expense.category} className="text-xs" />
                          <span className="truncate font-medium text-slate-800 dark:text-white">
                            {expense.title}
                          </span>
                        </span>
                        <span className="shrink-0 font-semibold text-rose-500 dark:text-pink-400">
                          -{formatCurrency(expense.amount)}
                        </span>
                      </button>
                    ))}
                    {searchResults.matchingBudgets.map(([category, limit]) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          navigate("/dashboard/budget");
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition hover:bg-slate-900/5 dark:hover:bg-white/10"
                      >
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          Budget: {category}
                        </span>
                        <span className="font-semibold text-violet-500 dark:text-violet-300">
                          {formatCurrency(limit)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Add Expense quick button */}
          <button
            type="button"
            onClick={onAddExpense}
            className="glass-btn-primary hidden px-3.5 py-2 text-xs sm:inline-flex"
          >
            <FaPlus className="text-[11px]" />
            <span>Add Expense</span>
          </button>

          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setShowNotifications((prev) => !prev)}
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 transition hover:border-violet-400/50 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/10"
            >
              <FaBell className="text-sm" />
              {budgetAlerts.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {budgetAlerts.length}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="glass-panel absolute right-0 top-full mt-2 w-72 rounded-2xl p-3 z-50">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Budget Alerts
                  </p>
                  <Link
                    to="/dashboard/budget"
                    onClick={() => setShowNotifications(false)}
                    className="text-xs font-semibold text-violet-500 hover:underline dark:text-violet-300"
                  >
                    Manage
                  </Link>
                </div>
                {budgetAlerts.length === 0 ? (
                  <p className="rounded-xl bg-emerald-500/10 p-2.5 text-xs text-emerald-600 dark:text-emerald-300">
                    All budgets are on track this month.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {budgetAlerts.map((alert) => (
                      <div
                        key={alert.category}
                        className={`rounded-xl p-2.5 text-xs ${
                          alert.over
                            ? "bg-rose-500/15 text-rose-600 dark:text-rose-300"
                            : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                        }`}
                      >
                        <p className="font-semibold">
                          {alert.category} {alert.over ? "over budget" : "nearing limit"}
                        </p>
                        <p className="mt-0.5 opacity-90">
                          {formatCurrency(alert.spent)} of {formatCurrency(alert.limit)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={isDarkMode ? "Use light theme" : "Use dark theme"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 transition hover:border-violet-400/50 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/10"
          >
            {isDarkMode ? <FaSun className="text-sm text-amber-300" /> : <FaMoon className="text-sm" />}
          </button>

          {/* Profile Avatar */}
          <Link
            to="/dashboard/profile"
            aria-label={`${user?.name || "User"} profile`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 text-sm font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.45)] transition hover:scale-105"
          >
            {(user?.name || "U").slice(0, 1).toUpperCase()}
          </Link>
        </div>
      </div>
    </header>
  );
}
