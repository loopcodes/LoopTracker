// Adds commas to a numeric string (supports decimals)
export const formatWithCommas = (value: string): string => {
  if (!value) return "";

  const [integer, decimal] = value.split(".");
  const formatted = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return decimal !== undefined ? `${formatted}.${decimal}` : formatted;
};

// Removes all non-numeric characters except decimal point
export const sanitizeAmount = (value: string): string => {
  return value.replace(/[^0-9.]/g, "");
};

// Format for currency icon
export const formatCurrency = (value: number | string): string => {
  const num = typeof value === "string" ? parseFloat(value) : value;
  return num.toLocaleString("en-NG", {
    style: "currency",
    currency: "NGN",
  });
};