import { formatInputDate } from "./dateHelpers";
import type { TransactionType, Transaction } from "../store/useStore";

export type DatePreset = "all" | "today" | "last7" | "thisMonth" | "custom";

export interface TransactionFilters {
  type: "all" | TransactionType;
  category: string;
  datePreset: DatePreset;
  fromDate: string;
  toDate: string;
  maxAmount: number;
}

// Returns { from, to } dates based on preset
export const getDateRange = (
  preset: DatePreset,
  selectedMonth: string,
  fromDate?: string,
  toDate?: string
) => {
  const now = new Date();
    if (preset === "all") return { from: "", to: "" };
  if (preset === "today") return { from: formatInputDate(now), to: formatInputDate(now) };
  if (preset === "last7") {
    const from = new Date(now);
    from.setDate(from.getDate() - 6);
    return { from: formatInputDate(from), to: formatInputDate(now) };
  }
 if (preset === "thisMonth") {
  const end = new Date(selectedMonth + "-01");
  end.setMonth(end.getMonth() + 1);
  end.setDate(0);
  return {
    from: `${selectedMonth}-01`,
    to: formatInputDate(end),
  };
}

  if (preset === "custom") return { from: fromDate || "", to: toDate || "" };
  return { from: "", to: "" };
};

// Filters transactions based on filters object
export const filterTransactions = (
  transactions: Transaction[],
  filters: TransactionFilters,
  selectedMonth: string
) => {
  const { from, to } = getDateRange(filters.datePreset, selectedMonth, filters.fromDate, filters.toDate);

  return transactions.filter((t) => {
    const matchesType = filters.type === "all" || t.type === filters.type;
    const matchesCategory = filters.category === "all" || t.category === filters.category;
    const matchesFrom = !from || t.date >= from;
    const matchesTo = !to || t.date <= to;
    const matchesAmount = filters.maxAmount ? t.amount <= filters.maxAmount : true;

    return matchesType && matchesCategory && matchesFrom && matchesTo && matchesAmount;
  });
};
