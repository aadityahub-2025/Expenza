export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  const variants = {
    primary: "fintech-btn-primary",
    secondary: "fintech-btn-secondary",
    ghost:
      "inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#64748B] transition hover:bg-slate-100 hover:text-[#0F172A] dark:text-[#9CA3AF] dark:hover:bg-white/[0.06] dark:hover:text-[#F9FAFB]",
    danger:
      "inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-500/20 dark:text-[#F87171]",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "",
    lg: "px-6 py-3 text-sm",
  };

  return (
    <button
      type={type}
      className={`${variants[variant] || variants.primary} ${sizes[size] || ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
