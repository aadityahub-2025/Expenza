export const CATEGORIES = {
  Food: { type: "needs", icon: "FaUtensils", color: "#f59e0b" },
  Shopping: { type: "wants", icon: "FaShoppingBag", color: "#ec4899" },
  Travel: { type: "wants", icon: "FaPlane", color: "#06b6d4" },
  Bills: { type: "needs", icon: "FaFileInvoiceDollar", color: "#ef4444" },
  Entertainment: { type: "wants", icon: "FaFilm", color: "#8b5cf6" },
  Transport: { type: "needs", icon: "FaBus", color: "#3b82f6" },
  Others: { type: "other", icon: "FaEllipsisH", color: "#64748b" },
};

export const CATEGORY_NAMES = Object.keys(CATEGORIES);

export const getCategoryMeta = (category) =>
  CATEGORIES[category] || CATEGORIES.Others;
