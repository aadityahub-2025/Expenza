import { LuPlus } from "react-icons/lu";
import { motion as Motion, useReducedMotion } from "framer-motion";

export default function FloatingButton({ onClick }) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.button
      type="button"
      aria-label="Add expense"
      whileHover={reduceMotion ? undefined : { scale: 1.04 }}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      onClick={onClick}
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#059669] text-white shadow-lg dark:bg-[#10B981] dark:text-[#042117] sm:hidden"
    >
      <LuPlus className="text-xl" />
    </Motion.button>
  );
}
