export const getCurrencyPreference = () =>
  localStorage.getItem("currency") || "INR";

export const setCurrencyPreference = (currency) => {
  localStorage.setItem("currency", currency);
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: getCurrencyPreference(),
    maximumFractionDigits: 0,
  }).format(Number.isFinite(Number(value)) ? Number(value) : 0);

export const formatCompactCurrency = (value) => {
  const numeric = Number.isFinite(Number(value)) ? Number(value) : 0;
  if (Math.abs(numeric) >= 1000) {
    return `${formatCurrency(Math.round(numeric / 1000))}K`;
  }
  return formatCurrency(numeric);
};

export default formatCurrency;
