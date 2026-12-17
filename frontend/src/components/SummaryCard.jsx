import CountUp from "react-countup";
import { useReducedMotion } from "framer-motion";

export default function SummaryCard({
  title,
  value,
  valueColor = "text-slate-800 dark:text-slate-100",
  numericValue,
  formatValue,
  icon,
  iconClassName = "bg-indigo-50 text-brand-indigo",
  description,
  trend,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-100 hover:shadow-xl dark:border-slate-800 dark:bg-brand-card">
      
      {/* Decorative Bubble Background */}
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-500/10 dark:to-purple-500/10 rounded-full blur-xl group-hover:scale-150 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-500/20 transition-all duration-500"></div>

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{title}</p>
          {icon && <span className={`rounded-xl p-3 ${iconClassName}`}>{icon}</span>}
        </div>
        <h2 className={`mt-4 text-2xl font-bold tracking-tight ${valueColor}`}>
          {numericValue === undefined ? value : (
            <CountUp
              end={numericValue}
              duration={reduceMotion ? 0 : 0.8}
              formattingFn={formatValue}
            />
          )}
        </h2>
        {description && <p className="mt-2 text-xs leading-5 text-slate-400 dark:text-slate-500">{description}</p>}
        {trend && (
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {trend.icon}
            {trend.label}
          </div>
        )}
      </div>
    </div>
  );
}