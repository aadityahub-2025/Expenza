const indianCurrency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const formatCurrency = (value) =>
  indianCurrency.format(Number.isFinite(Number(value)) ? Number(value) : 0);

export default formatCurrency;