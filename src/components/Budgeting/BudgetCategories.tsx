import React, { useMemo, useState } from "react";
import { useStore } from "../../store/useStore";
import CategoryCard from "./CategoryCard";
import BudgetModal from "./BudgetModal";
import { motion } from "framer-motion";
import Banner from "../ui/Banner";

const CategoryBudgets: React.FC = () => {
  const { categories, transactions, categoryBudgets } = useStore();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const [banner, setBanner] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const showBanner = (
    message: string,
    type: "success" | "error" = "success"
  ) => {
    setBanner({ message, type });
    setTimeout(() => setBanner(null), 3000);
  };

  const data = useMemo(() => {
    return categories
      .filter((c) => c.type === "expense")
      .map((cat) => {
        const spent = transactions
          .filter((t) => t.category === cat.name)
          .reduce((sum, t) => sum + t.amount, 0);

        const limit = categoryBudgets.find(
          (b) => b.category === cat.name
        )?.limit;

        return { name: cat.name, spent, limit };
      });
  }, [categories, transactions, categoryBudgets]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="space-y-4">
        <h2 className="font-bold text-gray-900 dark:text-gray-100 ">
          Budget Categories
        </h2>

        <Banner
          isVisible={!!banner}
          message={banner?.message || ""}
          type={banner?.type}
        />
        <div className="space-y-4">
          {data.map((c) => (
            <CategoryCard
              key={c.name}
              {...c}
              onEdit={() => setActiveCategory(c.name)}
            />
          ))}
        </div>

        {activeCategory && (
          <BudgetModal
            category={activeCategory}
            onClose={() => setActiveCategory(null)}
            onSuccess={showBanner}
          />
        )}
      </div>
    </motion.div>
  );
};

export default CategoryBudgets;
