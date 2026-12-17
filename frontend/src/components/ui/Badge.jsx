export default function Badge({ children, tone = "neutral", className = "" }) {
  const tones = {
    emerald:
      "border-emerald-500/25 bg-emerald-500/10 text-[#059669] dark:text-[#34D399]",
    income:
      "border-green-500/25 bg-green-500/10 text-[#16A34A] dark:text-[#22C55E]",
    expense:
      "border-red-500/25 bg-red-500/10 text-[#DC2626] dark:text-[#F87171]",
    warning:
      "border-amber-500/25 bg-amber-500/10 text-[#D97706] dark:text-[#FBBF24]",
    neutral:
      "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#9CA3AF]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
        tones[tone] || tones.neutral
      } ${className}`.trim()}
    >
      {children}
    </span>
  );
}
