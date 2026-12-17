import BentoCard from "../ui/BentoCard";

export default function AnalyticsCard({
  title,
  subtitle,
  icon,
  action,
  children,
  className = "",
}) {
  return (
    <BentoCard className={`p-5 sm:p-6 ${className}`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {icon && (
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#059669] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#34D399]">
              {icon}
            </span>
          )}
          <div>
            <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB] sm:text-base">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">{subtitle}</p>
            )}
          </div>
        </div>
        {action}
      </div>
      {children}
    </BentoCard>
  );
}
