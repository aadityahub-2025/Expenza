import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LuLayoutDashboard,
  LuArrowLeftRight,
  LuPiggyBank,
  LuChartColumn,
  LuSparkles,
  LuTrendingUp,
  LuUser,
  LuSettings,
  LuLogOut,
  LuPanelLeftClose,
  LuPanelLeftOpen,
  LuArrowRight,
  LuX,
} from "react-icons/lu";

const primaryMenu = [
  { name: "Overview", icon: LuLayoutDashboard, path: "/dashboard" },
  { name: "Transactions", icon: LuArrowLeftRight, path: "/dashboard/transactions" },
  { name: "Budgets", icon: LuPiggyBank, path: "/dashboard/budget" },
  { name: "Analytics", icon: LuChartColumn, path: "/dashboard/analytics" },
  { name: "AI Insights", icon: LuSparkles, path: "/dashboard/ai" },
  { name: "Predictions", icon: LuTrendingUp, path: "/dashboard/prediction" },
];

const accountMenu = [
  { name: "Profile", icon: LuUser, path: "/dashboard/profile" },
  { name: "Settings", icon: LuSettings, path: "/dashboard/settings" },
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
          `group flex items-center rounded-xl py-2.5 text-sm font-medium transition-all duration-200 ${
            collapsed ? "justify-center px-2.5" : "gap-3 px-3.5"
          } ${
            isActive
              ? "border border-emerald-500/25 bg-emerald-500/10 text-[#059669] dark:border-emerald-400/20 dark:bg-emerald-500/[0.12] dark:text-[#34D399]"
              : "border border-transparent text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A] dark:text-[#9CA3AF] dark:hover:bg-white/[0.04] dark:hover:text-[#F9FAFB]"
          }`
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              className={`shrink-0 text-[17px] transition-colors ${
                isActive
                  ? "text-[#059669] dark:text-[#34D399]"
                  : "text-[#64748B] group-hover:text-[#0F172A] dark:text-[#9CA3AF] dark:group-hover:text-[#F9FAFB]"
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
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col justify-between overflow-y-auto border-r border-[#E2E8F0] bg-[#FFFFFF] transition-all duration-300 dark:border-white/[0.08] dark:bg-[#111827] ${
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      } ${collapsed ? "w-20" : "w-64"}`}
    >
      <div className="p-4">
        {/* Brand */}
        <div
          className={`mb-7 flex items-center ${
            collapsed ? "justify-center" : "justify-between px-1"
          }`}
        >
          <Link to="/dashboard" onClick={onClose} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#059669] text-base font-bold text-white dark:bg-[#10B981] dark:text-[#042117]">
              E
            </span>
            {!collapsed && (
              <span className="text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F9FAFB]">
                Expenza
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-[#64748B] hover:bg-slate-100 dark:text-[#9CA3AF] dark:hover:bg-white/[0.06] lg:hidden"
          >
            <LuX className="text-base" />
          </button>
        </div>

        {/* Main Navigation */}
        {!collapsed && (
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9CA3AF]/70">
            Workspace
          </p>
        )}
        <nav aria-label="Dashboard navigation" className="space-y-1">
          {primaryMenu.map(renderNavLink)}
        </nav>

        <div className="my-4 border-t border-[#E2E8F0] dark:border-white/[0.08]" />

        {!collapsed && (
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#9CA3AF]/70">
            Account
          </p>
        )}
        <nav aria-label="Account navigation" className="space-y-1">
          {accountMenu.map(renderNavLink)}
        </nav>
      </div>

      {/* Bottom Smart Summary + Actions */}
      <div className="space-y-3 p-4 pt-0">
        {!collapsed && (
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#059669] dark:text-[#34D399]">
              <LuSparkles className="text-sm" />
              <span>AI Financial Coach</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] dark:text-[#9CA3AF]">
              Review 50/30/20 allocation and monthly spending forecasts.
            </p>
            <Link
              to="/dashboard/ai"
              onClick={onClose}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-[#059669] transition hover:bg-emerald-500/15 dark:text-[#34D399]"
            >
              Open AI Insights <LuArrowRight className="text-xs" />
            </Link>
          </div>
        )}

        <div className={`flex items-center gap-2 ${collapsed ? "flex-col" : ""}`}>
          <button
            type="button"
            onClick={() => {
              onClose?.();
              logout();
            }}
            title={collapsed ? "Logout" : undefined}
            className={`flex flex-1 items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 text-sm font-medium text-[#DC2626] transition hover:border-red-500/30 hover:bg-red-500/10 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#F87171] dark:hover:border-red-500/30 dark:hover:bg-red-500/10 ${
              collapsed ? "w-full justify-center px-2" : "gap-2.5 px-3.5"
            }`}
          >
            <LuLogOut className="text-base" />
            {!collapsed && <span>Logout</span>}
          </button>

          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-xl border border-[#E2E8F0] p-2.5 text-[#64748B] transition hover:bg-slate-100 hover:text-[#0F172A] dark:border-white/[0.08] dark:text-[#9CA3AF] dark:hover:bg-white/[0.06] dark:hover:text-[#F9FAFB] lg:inline-flex"
          >
            {collapsed ? (
              <LuPanelLeftOpen className="text-base" />
            ) : (
              <LuPanelLeftClose className="text-base" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
