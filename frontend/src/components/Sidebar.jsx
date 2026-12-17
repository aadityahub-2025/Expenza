import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaHome,
  FaListUl,
  FaWallet,
  FaChartLine,
  FaMagic,
  FaChartBar,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
  FaCrown,
  FaArrowRight,
  FaTimes,
} from "react-icons/fa";

const primaryMenu = [
  { name: "Overview", icon: FaHome, path: "/dashboard" },
  { name: "Transactions", icon: FaListUl, path: "/dashboard/transactions" },
  { name: "Budgets", icon: FaWallet, path: "/dashboard/budget" },
  { name: "Analytics", icon: FaChartLine, path: "/dashboard/analytics" },
  { name: "AI Insights", icon: FaMagic, path: "/dashboard/ai" },
  { name: "Predictions", icon: FaChartBar, path: "/dashboard/prediction" },
];

const accountMenu = [
  { name: "Profile", icon: FaUser, path: "/dashboard/profile" },
  { name: "Settings", icon: FaCog, path: "/dashboard/settings" },
];

export default function Sidebar({ open, collapsed, onClose, onToggleCollapsed }) {
  const { logout } = useAuth();

  const renderNavLink = (item) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.name}
        to={item.path}
        end={item.path === "/dashboard"}
        onClick={onClose}
        title={collapsed ? item.name : undefined}
        className={({ isActive }) =>
          `group relative flex items-center rounded-xl py-2.5 text-sm font-medium transition-all duration-200 ${
            collapsed ? "justify-center px-2.5" : "gap-3.5 px-3.5"
          } ${
            isActive
              ? "border border-violet-300/60 bg-gradient-to-r from-indigo-500/15 via-violet-500/20 to-purple-500/15 text-slate-900 shadow-[0_8px_24px_rgba(124,58,237,0.18)] dark:border-white/20 dark:from-white/15 dark:via-violet-500/20 dark:to-purple-500/10 dark:text-white dark:shadow-[0_8px_26px_rgba(124,58,237,0.28)]"
              : "border border-transparent text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300/80 dark:hover:bg-white/[0.06] dark:hover:text-white"
          }`
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              className={`shrink-0 text-base transition-transform duration-200 ${
                isActive
                  ? "text-violet-600 dark:text-violet-300"
                  : "text-slate-400 group-hover:scale-110 group-hover:text-violet-500 dark:text-slate-400 dark:group-hover:text-violet-300"
              }`}
            />
            {!collapsed && <span className="truncate">{item.name}</span>}
          </>
        )}
      </NavLink>
    );
  };

  return (
    <aside
      aria-label="Sidebar"
      className={`glass-panel fixed left-0 top-0 z-40 flex h-screen flex-col justify-between overflow-y-auto transition-all duration-300 lg:left-4 lg:top-4 lg:h-[calc(100vh-2rem)] lg:rounded-3xl ${
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      } ${collapsed ? "w-20" : "w-64"}`}
    >
      <div className="p-4">
        {/* Brand Header */}
        <div className={`mb-6 flex items-center ${collapsed ? "justify-center" : "justify-between px-1"}`}>
          <Link to="/dashboard" onClick={onClose} className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 text-lg font-bold text-white shadow-[0_6px_20px_rgba(124,58,237,0.45)]">
              E
            </span>
            {!collapsed && (
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Expenza
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10 lg:hidden"
          >
            <FaTimes />
          </button>
        </div>

        {/* Primary Menu */}
        <nav aria-label="Dashboard navigation" className="space-y-1.5">
          {primaryMenu.map(renderNavLink)}
        </nav>

        <div className="my-4 border-t border-slate-200/70 dark:border-white/10" />

        {/* Account Menu */}
        <nav aria-label="Account navigation" className="space-y-1.5">
          {accountMenu.map(renderNavLink)}
        </nav>
      </div>

      {/* Bottom AI Card + Controls */}
      <div className="space-y-3 p-4 pt-0">
        {!collapsed && (
          <div className="relative overflow-hidden rounded-2xl border border-violet-300/40 bg-gradient-to-br from-indigo-500/10 via-violet-500/15 to-purple-500/10 p-4 dark:border-white/15 dark:from-white/[0.08] dark:via-violet-500/[0.14] dark:to-purple-600/[0.14]">
            <div className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-violet-500/25 blur-xl" />
            <div className="relative z-10">
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/20 text-amber-500 dark:text-amber-300">
                <FaCrown className="text-sm" />
              </div>
              <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                Track Smarter with AI
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300/80">
                Get personalized insights, budget suggestions and spending predictions.
              </p>
              <Link
                to="/dashboard/ai"
                onClick={onClose}
                className="glass-btn-primary mt-3 w-full py-2 text-xs"
              >
                Explore AI <FaArrowRight className="text-[10px]" />
              </Link>
            </div>
          </div>
        )}

        <div className={`flex items-center gap-2 ${collapsed ? "flex-col" : ""}`}>
          <button
            type="button"
            onClick={logout}
            title={collapsed ? "Logout" : undefined}
            className={`flex flex-1 items-center rounded-xl border border-transparent py-2.5 text-sm font-medium text-slate-600 transition hover:border-rose-500/25 hover:bg-rose-500/10 hover:text-rose-500 dark:text-slate-300/80 dark:hover:text-rose-300 ${
              collapsed ? "w-full justify-center px-2" : "gap-3 px-3.5"
            }`}
          >
            <FaSignOutAlt className="text-base" />
            {!collapsed && <span>Logout</span>}
          </button>

          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-xl border border-slate-200/80 p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-violet-600 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white lg:inline-flex"
          >
            {collapsed ? <FaChevronRight className="text-xs" /> : <FaChevronLeft className="text-xs" />}
          </button>
        </div>
      </div>
    </aside>
  );
}
