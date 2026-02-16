// Group by month (used elsewhere)
export const getMonthKey = (dateStr: string) => dateStr.slice(0, 7);

// Format dates for tables & UI display
export const formatDate = (dateStr: string | number): string => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

// Format for date input
export const formatInputDate = (
  date: Date | string | number = new Date()
): string => {
  const d = new Date(date);
  return d.toISOString().slice(0, 10);
};

// Preset helpers (used by forms)
export const getToday = () => formatInputDate();

export const getYesterday = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return formatInputDate(d);
};


// Format X-axis / tooltip labels for charts
export const formatDateLabel = (
  value: string | number | undefined,
  mode: "daily" | "monthly" | "yearly" = "daily"
): string => {
  if (value === undefined) return "";

  const dateStr = typeof value === "number" ? value.toString() : value;

  if (mode === "daily" && dateStr.length === 10) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }

  if (mode === "monthly" && dateStr.length === 7) {
    const [year, month] = dateStr.split("-");
    const d = new Date(Number(year), Number(month) - 1);
    return d.toLocaleDateString("en-US", { month: "short" });
  }

  if (mode === "yearly" && dateStr.length === 4) {
    return dateStr;
  }

  return dateStr;
};

