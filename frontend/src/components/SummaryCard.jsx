import CountUp from "react-countup";
import { useReducedMotion } from "framer-motion";
import BentoCard from "./ui/BentoCard";

export default function SummaryCard({
  title,
  value,
  valueColor = "text-[#0F172A] dark:text-[#F9FAFB]",
  numericValue,
  formatValue,
  icon,
  iconClassName = "bg-emerald-500/10 text-[#059669] dark:text-[#34D399]",
  featured = false,
  trend,
  subtitle,
  footer,
  delay = 0,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <BentoCard
      variant={featured ? "featured" : "default"}
      interactive
      animate
      delay={delay}
      className={`p-5 ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
            {title}
          </p>
          <h2
            className={`mt-2 font-bold tracking-tight tabular-nums ${
              featured ? "text-3xl sm:text-[2rem]" : "text-xl sm:text-2xl"
            } ${valueColor}`}
          >
            {numericValue === undefined ? (
              value
            ) : (
              <CountUp
                end={numericValue}
                duration={reduceMotion ? 0 : 0.7}
                formattingFn={formatValue}
              />
            )}
          </h2>
        </div>

        {icon && (
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] text-lg dark:border-white/[0.08] ${iconClassName}`}
          >
            {icon}
          </span>
        )}
      </div>

      {trend && (
        <p className={`mt-3 flex items-center gap-1.5 text-xs font-medium ${trend.colorClass}`}>
          {trend.icon}
          <span>{trend.label}</span>
        </p>
      )}

      {subtitle && (
        <p className="mt-1.5 text-xs text-[#64748B] dark:text-[#9CA3AF]">
          {subtitle}
        </p>
      )}

      {footer}
    </BentoCard>
  );
}
