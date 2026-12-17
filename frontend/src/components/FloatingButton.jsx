import { FaPlus } from "react-icons/fa";
import { motion as Motion, useReducedMotion } from "framer-motion";

export default function FloatingButton({ onClick }) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.button
      type="button"
      aria-label="Add expense"
      whileHover={reduceMotion ? undefined : { scale: 1.08 }}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      onClick={onClick}
      className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 text-xl text-white shadow-[0_12px_32px_rgba(124,58,237,0.5)] sm:bottom-8 sm:right-8 sm:hidden"
    >
      <FaPlus />
    </Motion.button>
  );
}
