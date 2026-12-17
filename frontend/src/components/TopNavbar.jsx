import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LuBell,
  LuCalendar,
  LuChevronDown,
  LuLogOut,
  LuMenu,
  LuMoon,
  LuPlus,
  LuSearch,
  LuSettings,
  LuSun,
  LuUser,
} from "react-icons/lu";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useExpense } from "../context/ExpenseContext";
import { getLocalMonthString } from "../utils/date";
import { formatCurrency } from "../utils/formatCurrency";
import CategoryIcon from "./CategoryIcon";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

export default function TopNavbar({ onMenuClick, onAddExpense, onEditExpense }) {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { expenses, budgets, savings, monthlyExpense } = useExpense();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const searchInputRef = useRef(null);
  const notifRef = useRef(null);
  const searchBoxRef = useRef(null);
  const profileRef = useRef(null);

  const firstName = (user?.name || "there").trim().split(/\s+/)[0];
  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === "Escape") {
        setSearchFocused(false);
        setShowNotifications(false);
        setShowProfileMenu(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setSearchFocused(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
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
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/80 px-4 py-3.5 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0B0F19]/80 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left Greeting + Date + Overview */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            className="rounded-xl border border-[#E2E8F0] bg-white p-2.5 text-[#0F172A] dark:border-white/[0.08] dark:bg-[#151D2B] dark:text-[#F9FAFB] lg:hidden"
          >
            <LuMenu className="text-base" />
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F9FAFB] sm:text-xl">
                {getGreeting()}, {firstName}
              </h1>
              <span className="hidden items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-medium text-[#64748B] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#9CA3AF] sm:inline-flex">
                <LuCalendar className="text-[11px] text-[#059669] dark:text-[#34D399]" />
                {todayLabel}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Monthly spend{" "}
              <span className="font-semibold tabular-nums text-[#0F172A] dark:text-[#F9FAFB]">
                {formatCurrency(monthlyExpense)}
              </span>{" "}
              · Net balance{" "}
              <span
                className={`font-semibold tabular-nums ${
                  savings >= 0
                    ? "text-[#16A34A] dark:text-[#22C55E]"
                    : "text-[#DC2626] dark:text-[#F87171]"
                }`}
              >
                {formatCurrency(savings)}
              </span>
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-2.5">
          {/* Search */}
          <div ref={searchBoxRef} className="relative hidden w-full max-w-[260px] md:block">
            <LuSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#64748B] dark:text-[#9CA3AF]" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search transactions..."
              aria-label="Search transactions and budgets"
              className="fintech-input py-2 pl-9 pr-14 text-xs"
            />
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-[#E2E8F0] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#64748B] dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-[#9CA3AF]">
              Ctrl K
            </kbd>

            {searchFocused && searchQuery.trim() && (
              <div className="bento-card absolute left-0 right-0 top-full z-50 mt-2 p-2">
                {!hasSearchMatches ? (
                  <p className="px-3 py-2 text-xs text-[#64748B] dark:text-[#9CA3AF]">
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
                        className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <CategoryIcon category={expense.category} className="p-1.5 text-xs" />
                          <span className="truncate font-medium text-[#0F172A] dark:text-[#F9FAFB]">
                            {expense.title}
                          </span>
                        </span>
                        <span className="shrink-0 font-semibold tabular-nums text-[#DC2626] dark:text-[#F87171]">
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
                        className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                      >
                        <span className="font-medium text-[#0F172A] dark:text-[#F9FAFB]">
                          Budget: {category}
                        </span>
                        <span className="font-semibold tabular-nums text-[#059669] dark:text-[#34D399]">
                          {formatCurrency(limit)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onAddExpense}
            className="fintech-btn-primary hidden px-3.5 py-2 text-xs sm:inline-flex"
          >
            <LuPlus className="text-sm" />
            <span>Add Expense</span>
          </button>

          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setShowNotifications((prev) => !prev)}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#64748B] transition hover:text-[#0F172A] dark:border-white/[0.08] dark:bg-[#151D2B] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB]"
            >
              <LuBell className="text-base" />
              {budgetAlerts.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FBBF24] px-1 text-[10px] font-bold text-[#0B0F19]">
                  {budgetAlerts.length}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="bento-card absolute right-0 top-full z-50 mt-2 w-72 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9CA3AF]">
                    Budget Alerts
                  </p>
                  <Link
                    to="/dashboard/budget"
                    onClick={() => setShowNotifications(false)}
                    className="text-xs font-semibold text-[#059669] hover:underline dark:text-[#34D399]"
                  >
                    Manage
                  </Link>
                </div>
                {budgetAlerts.length === 0 ? (
                  <p className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2.5 text-xs text-[#059669] dark:text-[#34D399]">
                    All budgets are on track this month.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {budgetAlerts.map((alert) => (
                      <div
                        key={alert.category}
                        className={`rounded-xl border p-2.5 text-xs ${
                          alert.over
                            ? "border-red-500/25 bg-red-500/10 text-[#DC2626] dark:text-[#F87171]"
                            : "border-amber-500/25 bg-amber-500/10 text-[#D97706] dark:text-[#FBBF24]"
                        }`}
                      >
                        <p className="font-semibold">
                          {alert.category} {alert.over ? "over budget" : "nearing limit"}
                        </p>
                        <p className="mt-0.5 tabular-nums opacity-90">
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
            aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#64748B] transition hover:text-[#0F172A] dark:border-white/[0.08] dark:bg-[#151D2B] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB]"
          >
            {isDarkMode ? (
              <LuSun className="text-base text-[#FBBF24]" />
            ) : (
              <LuMoon className="text-base" />
            )}
          </button>

          {/* Profile Dropdown */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setShowProfileMenu((prev) => !prev);
                setShowNotifications(false);
              }}
              aria-label="Account menu"
              aria-expanded={showProfileMenu}
              aria-haspopup="menu"
              className="flex h-9 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white pl-1 pr-2 transition hover:border-emerald-500/35 dark:border-white/[0.08] dark:bg-[#151D2B] dark:hover:border-emerald-400/30"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 text-xs font-bold text-[#059669] dark:text-[#34D399]">
                {(user?.name || "U").slice(0, 1).toUpperCase()}
              </span>
              <LuChevronDown
                className={`text-xs text-[#64748B] transition-transform duration-200 dark:text-[#9CA3AF] ${
                  showProfileMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {showProfileMenu && (
              <div
                role="menu"
                className="bento-card absolute right-0 top-full z-50 mt-2 w-56 p-2"
              >
                <div className="border-b border-[#E2E8F0] px-2.5 py-2 dark:border-white/[0.08]">
                  <p className="truncate text-xs font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
                    {user?.name || "User"}
                  </p>
                  <p className="truncate text-[11px] text-[#64748B] dark:text-[#9CA3AF]">
                    {user?.email || ""}
                  </p>
                </div>

                <div className="my-1 space-y-0.5">
                  <Link
                    to="/dashboard/profile"
                    role="menuitem"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium text-[#0F172A] transition hover:bg-slate-100 dark:text-[#F9FAFB] dark:hover:bg-white/[0.06]"
                  >
                    <LuUser className="text-sm text-[#059669] dark:text-[#34D399]" />
                    <span>Profile</span>
                  </Link>
                  <Link
                    to="/dashboard/settings"
                    role="menuitem"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium text-[#0F172A] transition hover:bg-slate-100 dark:text-[#F9FAFB] dark:hover:bg-white/[0.06]"
                  >
                    <LuSettings className="text-sm text-[#059669] dark:text-[#34D399]" />
                    <span>Settings</span>
                  </Link>
                </div>

                <div className="border-t border-[#E2E8F0] pt-1 dark:border-white/[0.08]">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShowProfileMenu(false);
                      logout();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-[#DC2626] transition hover:bg-red-500/10 dark:text-[#F87171]"
                  >
                    <LuLogOut className="text-sm" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
