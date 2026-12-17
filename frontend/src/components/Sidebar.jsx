import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Illustration from "./Illustration";
import {
  FaChartPie,
  FaWallet,
  FaChartBar,
  FaRobot,
  FaPiggyBank,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const menu = [
  { name: "Overview", icon: FaChartPie, path: "/dashboard" },
  { name: "Transactions", icon: FaWallet, path: "/dashboard/transactions" },
  { name: "Budgets", icon: FaPiggyBank, path: "/dashboard/budget" },
  { name: "Analytics", icon: FaChartBar, path: "/dashboard/analytics" },
  { name: "AI Insights", icon: FaRobot, path: "/dashboard/ai" },
  { name: "Profile", icon: FaUserCircle, path: "/dashboard/profile" },
  { name: "Settings", icon: FaCog, path: "/dashboard/settings" },
];

export default function Sidebar({ open, collapsed, onClose, onToggleCollapsed }) {
  const { logout } = useAuth();

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-slate-200/80 bg-white transition-all duration-300 dark:border-slate-800 dark:bg-brand-card ${
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      } ${collapsed ? "w-20" : "w-64"}`}
    >
      <div className="p-4">
        <div className={`mb-8 flex items-center ${collapsed ? "justify-center" : "gap-3 px-2"}`}>
          <Illustration
            name="logo"
            alt="Expenza logo"
            publicFile
            loading="eager"
            className="h-10 w-10 shrink-0 rounded-xl"
          />
          {!collapsed && <h1 className="text-xl font-bold text-slate-900 dark:text-white">Expenza</h1>}
        </div>

        <nav aria-label="Dashboard navigation" className="space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/dashboard"}
                onClick={onClose}
                title={collapsed ? item.name : undefined}
                className={({ isActive }) =>
                  `group relative flex items-center rounded-2xl py-3 text-sm font-semibold transition-all duration-300 ${
                    collapsed ? "justify-center px-3" : "gap-4 px-4"
                  } ${
                    isActive
                      ? "bg-brand-indigo text-white shadow-lg shadow-indigo-200/60 dark:shadow-none"
                      : "text-slate-500 hover:bg-indigo-50 hover:text-brand-indigo dark:text-slate-400 dark:hover:bg-indigo-500/10"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`relative z-10 text-lg ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                    {!collapsed && <span className="relative z-10">{item.name}</span>}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-4">
        <button
          type="button"
          onClick={onToggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="mb-3 hidden w-full items-center justify-center rounded-xl p-3 text-slate-400 hover:bg-slate-100 hover:text-brand-indigo dark:hover:bg-slate-800 lg:flex"
        >
          {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </button>
        <button
          type="button"
          onClick={logout}
          title={collapsed ? "Logout" : undefined}
          className={`flex w-full items-center rounded-xl py-3 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white ${
            collapsed ? "justify-center" : "gap-3 px-4"
          }`}
        >
          <FaSignOutAlt className="text-lg" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
