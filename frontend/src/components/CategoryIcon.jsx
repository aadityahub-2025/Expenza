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

export default function CategoryIcon({ category, className = "text-lg" }) {
  const meta = getCategoryMeta(category);
  const Icon = icons[meta.icon];
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg p-2 ${className}`}
      style={{ color: meta.color, backgroundColor: `${meta.color}18` }}
      aria-hidden="true"
    >
      <Icon />
    </span>
  );
}
