import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { useStore } from "../../store/useStore";

const Welcome: React.FC = () => {
  const name = useStore((s) => s.user.name);
  const displayName = name || "Guest";

  // Time-based greeting
  const greeting = useMemo(() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  // Time-based subtitle
  const subtitle = useMemo(() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Let’s plan your day financially";
    if (hour < 18) return "Keep tabs on your spending";
    return "Review your finances before you rest";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="
        flex flex-col
        px-1 sm:px-2
        gap-0.5 sm:gap-1.5
        text-gray-900 dark:text-white
      "
    >
      {/* Greeting */}
      <h2
        className="
          font-bold
          text-base sm:text-xl lg:text-2xl
          leading-tight
          truncate
          max-w-[55vw] sm:max-w-none
        "
      >
        {`${greeting}, ${displayName}`}
      </h2>

      {/* Subtitle */}
      <p
        className="
          text-xs sm:text-sm
          text-gray-600 dark:text-gray-400
        "
      >
        <span className=" sm:inline">{subtitle}</span>
      </p>
    </motion.div>
  );
};

export default Welcome;
