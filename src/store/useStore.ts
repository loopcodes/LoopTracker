import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";

/* ------------------ TYPES ------------------ */

export type TransactionType = "income" | "expense" | "savings";

export type Transaction = {
  id: string;
  type: TransactionType;
  category: string;
  subcategory?: string;
  amount: number;
  date: string;
  note?: string;
};

export type Category = {
  name: string;
  type: TransactionType;
  color: string;
  subcategories: string[];
};

export type SavingsGoal = {
  id: string;
  name: string;
  target: number;
  category?: string;
};

export type CategoryBudget = {
  category: string;
  limit: number;
};

export type UserProfile = {
  name: string;
  onboarded: boolean;
};

/* ------------------ STORE STATE ------------------ */

type AppState = {
  /** User */
  user: UserProfile;
  setUser: (name: string) => void;
  completeOnboarding: () => void;

  /** Core data */
  transactions: Transaction[];
  categories: Category[];

  /** Savings goals */
  savingsGoals: SavingsGoal[];
  addSavingsGoal: (goal: Omit<SavingsGoal, "id">) => void;
  deleteSavingsGoal: (id: string) => void;

  /** Transactions */
  addTransaction: (t: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;

  /** Budget */
  budget: number;
  setBudget: (amount: number) => void;

  /** Category budgets */
  categoryBudgets: CategoryBudget[];
  setCategoryBudget: (category: string, limit: number) => void;
  removeCategoryBudget: (category: string) => void;

  /** UI-only */
  selectedMonth: string;
  setSelectedMonth: (month: string) => void;

  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;

  /** Helpers */
  addCustomSubcategory: (categoryName: string, subcategory: string) => void;
};

/* ------------------ DEFAULT CATEGORIES ------------------ */

const defaultCategories: Category[] = [
  { name: "Income", type: "income", color: "#22c55e", subcategories: ["Salary", "Allowance", "Freelance", "Gifts"] },
  { name: "Housing", type: "expense", color: "#E57373", subcategories: ["Rent", "Utilities", "Internet"] },
  { name: "Food", type: "expense", color: "#FFB74D", subcategories: ["Groceries", "Takeout", "Dining out"] },
  { name: "Transportation", type: "expense", color: "#B0BEC5", subcategories: ["Fuel", "Public Transport", "Private Transport"] },
  { name: "Health", type: "expense", color: "#00BCD4", subcategories: ["Medical", "Gym", "Therapy"] },
  { name: "Lifestyle", type: "expense", color: "#FFEB3B", subcategories: ["Entertainment", "Subscriptions", "Shopping"] },
  { name: "Savings", type: "savings", color: "#9C27B0", subcategories: ["Emergency", "Investments", "Travel"] },
  { name: "Miscellaneous", type: "expense", color: "#000000", subcategories: ["Debts", "Repairs", "One-off Purchase"] },
];

/* ------------------ STORE ------------------ */

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      /* ---------- USER ---------- */
      user: {
        name: "",
        onboarded: false,
      },

      setUser: (name) =>
        set((state) => ({ user: { ...state.user, name } })),

      completeOnboarding: () =>
        set((state) => ({ user: { ...state.user, onboarded: true } })),

      /* ---------- CORE DATA ---------- */
      transactions: [],
      categories: defaultCategories,

      /* ---------- BUDGET ---------- */
      budget: 0,
      setBudget: (amount) => set({ budget: amount }),

      /* ---------- SAVINGS GOALS ---------- */
      savingsGoals: [],
      addSavingsGoal: (goal) =>
        set({ savingsGoals: [...get().savingsGoals, { ...goal, id: uuidv4() }] }),
      deleteSavingsGoal: (id) =>
        set({ savingsGoals: get().savingsGoals.filter((g) => g.id !== id) }),

      /* ---------- TRANSACTIONS ---------- */
      addTransaction: (t) =>
        set({ transactions: [...get().transactions, { ...t, id: uuidv4() }] }),
      deleteTransaction: (id) =>
        set({ transactions: get().transactions.filter((t) => t.id !== id) }),

      /* ---------- CATEGORY BUDGETS ---------- */
      categoryBudgets: [],
      setCategoryBudget: (category, limit) =>
        set((state) => {
          const exists = state.categoryBudgets.find((b) => b.category === category);
          return {
            categoryBudgets: exists
              ? state.categoryBudgets.map((b) =>
                  b.category === category ? { ...b, limit } : b
                )
              : [...state.categoryBudgets, { category, limit }],
          };
        }),
      removeCategoryBudget: (category) =>
        set({ categoryBudgets: get().categoryBudgets.filter((b) => b.category !== category) }),

      /* ---------- UI ---------- */
      selectedMonth: new Date().toISOString().slice(0, 7),
      setSelectedMonth: (month) => set({ selectedMonth: month }),
      selectedCategory: null,
      setSelectedCategory: (cat) => set({ selectedCategory: cat }),

      /* ---------- HELPERS ---------- */
      addCustomSubcategory: (categoryName, subcategory) =>
        set({
          categories: get().categories.map((cat) =>
            cat.name === categoryName && !cat.subcategories.includes(subcategory)
              ? { ...cat, subcategories: [...cat.subcategories, subcategory] }
              : cat
          ),
        }),
    }),
    {
      name: "expense-tracker",
      partialize: (state) => ({
        user: state.user,
        budget: state.budget,
        categories: state.categories,
        transactions: state.transactions,
        savingsGoals: state.savingsGoals,
        categoryBudgets: state.categoryBudgets,
      }),
    }
  )
);
