import React, { useEffect, useState } from "react";
import Welcome from "./ui/Welcome";
import { FiSun, FiMoon, FiMenu } from "react-icons/fi";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  // Scroll effect
  useEffect(() => {
    const container = document.querySelector(".h-full.overflow-y-auto");

    const handleScroll = () => {
      if (container) setScrolled(container.scrollTop > 20);
    };

    container?.addEventListener("scroll", handleScroll);
    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize dark mode from session storage
  useEffect(() => {
    const stored = sessionStorage.getItem("darkMode");
    const isDark = stored !== null ? stored === "true" : true; // default to dark
   
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      document.documentElement.classList.toggle("dark", newMode);
      sessionStorage.setItem("darkMode", String(newMode)); // persist for session
      return newMode;
    });
  };

  return (
    <header
      className={`
        sticky top-0 z-20
        transition-all duration-300
        ${
          scrolled
            ? "bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl shadow-sm"
            : "bg-transparent"
        }
        px-3 
        h-14 sm:h-16
        flex items-center justify-between
      `}
    >
      {/* Left */}
      <div className="truncate max-w-[65vw] sm:max-w-none">
        <Welcome />
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          aria-label="Toggle dark mode"
          className="
            relative
            w-9 h-9 sm:w-10 sm:h-10
            rounded-full
            bg-gray-200/70 dark:bg-gray-700/70
            hover:bg-gray-300 dark:hover:bg-gray-600
            transition-colors duration-300
            flex items-center justify-center
          "
        >
          <FiMoon
            className={`
              absolute w-4 h-4 sm:w-5 sm:h-5
              transition-all duration-300 ease-out
              ${
                darkMode
                  ? "opacity-0 scale-75 rotate-90"
                  : "opacity-100 scale-100 rotate-0"
              }
            `}
          />
          <FiSun
            className={`
              absolute w-4 h-4 sm:w-5 sm:h-5
              text-yellow-400
              transition-all duration-300 ease-out
              ${
                darkMode
                  ? "opacity-100 scale-100 rotate-0"
                  : "opacity-0 scale-75 -rotate-90"
              }
            `}
          />
        </button>

        {/* Hamburger */}
        <button
          onClick={onMenuClick}
          className="
            lg:hidden
            p-2 sm:p-2.5
            rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-700
            active:scale-95 transition
          "
          aria-label="Open menu"
        >
          <FiMenu size={18} />
        </button>
      </div>
    </header>
  );
};

export default Header;
