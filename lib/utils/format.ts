const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const wholeCurrencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Formats a price, dropping the cents for whole-dollar amounts ("$15", "$12.50"). */
export const formatCurrency = (value: number) =>
  (Number.isInteger(value) ? wholeCurrencyFormatter : currencyFormatter).format(value);
