import CountUp from "react-countup";
import { motion as Motion, useReducedMotion } from "framer-motion";

export default function SummaryCard({
  title,
  value,
  valueColor = "text-slate-900 dark:text-white",
  numericValue,
  formatValue,
  icon,
  iconClassName = "bg-violet-500/20 text-violet-300",
  featured = false,
  trend,
  subtitle,
  delay = 0,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : delay }}
      className={`glass-card glass-card-hover group p-5 ${
        featured ? "glow-card-violet" : ""
      }`}
    >
      {/* Subtle top-right glow orb */}
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl transition-opacity duration-300 ${
          featured
            ? "bg-violet-500/35 opacity-90"
            : "bg-indigo-500/15 opacity-60 group-hover:opacity-100"
        }`}
      />

      <div className="relative z-10 flex items-start gap-3.5">
        {icon && (
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-base shadow-inner ${iconClassName}`}
          >
            {icon}
          </span>
        )}

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-300/80">
            {title}
          </p>

          <h2 className={`mt-1 text-2xl font-bold tracking-tight sm:text-[1.65rem] ${valueColor}`}>
            {numericValue === undefined ? (
              value
            ) : (
              <CountUp
                end={numericValue}
                duration={reduceMotion ? 0 : 0.75}
                formattingFn={formatValue}
              />
            )}
          </h2>

          {trend && (
            <p className={`mt-1.5 flex items-center gap-1 text-xs font-medium ${trend.colorClass}`}>
              {trend.icon}
              <span>{trend.label}</span>
            </p>
          )}

          {subtitle && (
            <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-400/80">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </Motion.div>
  );
}
