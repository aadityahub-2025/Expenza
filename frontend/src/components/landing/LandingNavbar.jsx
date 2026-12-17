import { useState } from "react";
import { Link } from "react-router-dom";
import { LuMenu, LuMoon, LuSun, LuX } from "react-icons/lu";
import { useTheme } from "../../context/ThemeContext";

const links = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Benefits", href: "#benefits" },
  { label: "About", href: "#about" },
];

export default function LandingNavbar({ isAuthenticated }) {
  const [open, setOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useTheme();

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E2E8F0] bg-white/85 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0B0F19]/85">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8"
      >
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#059669] text-base font-bold text-white dark:bg-[#10B981] dark:text-[#042117]">
            E
          </span>
          <span className="text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F9FAFB]">
            Expenza
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#64748B] transition hover:text-[#0F172A] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#64748B] dark:border-white/[0.08] dark:bg-[#151D2B] dark:text-[#9CA3AF]"
          >
            {isDarkMode ? <LuSun className="text-base text-[#FBBF24]" /> : <LuMoon className="text-base" />}
          </button>

          {isAuthenticated ? (
            <Link to="/dashboard" className="fintech-btn-primary px-5 py-2">
              Open Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="fintech-btn-secondary px-4 py-2">
                Sign In
              </Link>
              <Link to="/register" className="fintech-btn-primary px-5 py-2">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="rounded-xl border border-[#E2E8F0] bg-white p-2.5 text-[#0F172A] dark:border-white/[0.08] dark:bg-[#151D2B] dark:text-[#F9FAFB] lg:hidden"
        >
          {open ? <LuX /> : <LuMenu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-[#E2E8F0] bg-white px-5 py-4 dark:border-white/[0.08] dark:bg-[#111827] lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1.5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A] dark:text-[#9CA3AF] dark:hover:bg-white/[0.05] dark:hover:text-[#F9FAFB]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  onClick={closeMenu}
                  className="fintech-btn-primary col-span-2 text-center"
                >
                  Open Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" onClick={closeMenu} className="fintech-btn-secondary text-center">
                    Sign In
                  </Link>
                  <Link to="/register" onClick={closeMenu} className="fintech-btn-primary text-center">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
