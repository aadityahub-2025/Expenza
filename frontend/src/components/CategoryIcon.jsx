import {
  LuUtensils,
  LuShoppingBag,
  LuPlane,
  LuReceipt,
  LuFilm,
  LuBus,
  LuEllipsis,
} from "react-icons/lu";
import { getCategoryMeta } from "../utils/categories";

const categoryIcons = {
  Food: LuUtensils,
  Shopping: LuShoppingBag,
  Travel: LuPlane,
  Bills: LuReceipt,
  Entertainment: LuFilm,
  Transport: LuBus,
  Others: LuEllipsis,
};

export default function CategoryIcon({ category, className = "text-base" }) {
  const meta = getCategoryMeta(category);
  const Icon = categoryIcons[category] || categoryIcons.Others;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] p-2 dark:border-white/[0.08] ${className}`}
      style={{ color: meta.color, backgroundColor: `${meta.color}18` }}
      aria-hidden="true"
    >
      <Icon />
    </span>
  );
}
