import { motion as Motion, useReducedMotion } from "framer-motion";

export default function BentoCard({
  children,
  variant = "default",
  interactive = false,
  animate = false,
  delay = 0,
  className = "",
  as = "section",
}) {
  const reduceMotion = useReducedMotion();
  const baseClass =
    variant === "glass"
      ? "bento-glass"
      : variant === "featured"
        ? "bento-card border-emerald-500/30 dark:border-emerald-400/25 bg-gradient-to-br from-emerald-50/70 via-white to-white dark:from-emerald-500/[0.08] dark:via-[#151D2B] dark:to-[#151D2B]"
        : "bento-card";

  const interactiveClass = interactive ? "bento-card-interactive" : "";
  const combined = `${baseClass} ${interactiveClass} ${className}`.trim();

  if (!animate) {
    const Tag = as;
    return <Tag className={combined}>{children}</Tag>;
  }

  const MotionTag = Motion[as] || Motion.section;
  return (
    <MotionTag
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, delay: reduceMotion ? 0 : delay }}
      className={combined}
    >
      {children}
    </MotionTag>
  );
}
