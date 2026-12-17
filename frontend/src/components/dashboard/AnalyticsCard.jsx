export default function AnalyticsCard({
  title,
  subtitle,
  icon,
  action,
  children,
  className = "",
}) {
  return (
    <section className={`glass-card p-5 sm:p-6 ${className}`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {icon && (
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-500/15 text-sm text-violet-600 dark:border-white/15 dark:bg-white/10 dark:text-violet-300">
              {icon}
            </span>
          )}
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
            )}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
