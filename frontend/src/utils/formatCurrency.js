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

export default formatCurrency;