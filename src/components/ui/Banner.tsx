import { motion, AnimatePresence } from "framer-motion";
import React from "react";

type BannerProps = {
  message: string;
  type?: "success" | "error";
  isVisible: boolean;
};

const Banner: React.FC<BannerProps> = ({ message, type = "success", isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`mb-4 p-3 rounded-xl text-center text-sm font-medium ${
            type === "success"
              ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200"
              : "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200"
          }`}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Banner;
