import {
  FaUtensils,
  FaShoppingBag,
  FaPlane,
  FaFileInvoiceDollar,
  FaFilm,
  FaBus,
  FaEllipsisH,
} from "react-icons/fa";
import { getCategoryMeta } from "../utils/categories";

const icons = {
  FaUtensils,
  FaShoppingBag,
  FaPlane,
  FaFileInvoiceDollar,
  FaFilm,
  FaBus,
  FaEllipsisH,
};

export default function CategoryIcon({ category, className = "text-base" }) {
  const meta = getCategoryMeta(category);
  const Icon = icons[meta.icon];
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl border border-white/10 p-2.5 ${className}`}
      style={{ color: meta.color, backgroundColor: `${meta.color}22` }}
      aria-hidden="true"
    >
      <Icon />
    </span>
  );
}
