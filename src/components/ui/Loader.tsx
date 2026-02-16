import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../store/useStore";
import Confetti from "react-confetti";

const Loader: React.FC = () => {
  const navigate = useNavigate();
  const { user, budget, completeOnboarding } = useStore();

  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    if (user.onboarded || !user.name || !budget) {
      navigate("/", { replace: true });
    }
  }, [user, budget, navigate]);

  useEffect(() => {
    const confettiTimer = setTimeout(() => {
      setShowConfetti(false);
    }, 4000);

    const navTimer = setTimeout(() => {
      completeOnboarding();
      navigate("/dashboard", { replace: true });
    }, 4500);

    return () => {
      clearTimeout(confettiTimer);
      clearTimeout(navTimer);
    };
  }, [navigate, completeOnboarding]);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-linear-to-tr from-blue-600 to-indigo-700 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      {showConfetti && <Confetti numberOfPieces={120} recycle={false} />}

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.95 }}
        className="text-center text-white px-6 z-10"
      >
        <div className="text-6xl mb-6">∞</div>

        <h1 className="text-2xl sm:text-3xl font-bold">
          Welcome{user.name ? `, ${user.name}` : ""}!
        </h1>

        <p className="mt-2 text-white/80">Preparing your dashboard…</p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.5 }}
          className="h-1 bg-white/80 rounded-full mt-8 mx-auto max-w-xs"
        />
      </motion.div>
    </div>
  );
};

export default Loader;
