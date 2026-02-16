import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiRepeat,
  FiPieChart,
  FiTrendingUp,
  FiChevronsLeft,
  FiChevronsRight,
} from "react-icons/fi";
import { MdOutlineSavings } from "react-icons/md";

interface SidebarProps {
  isOpen: boolean;
  collapsed: boolean;
  onClose: () => void;
  onCollapseToggle: () => void;
}

const links = [
  { name: "Dashboard", path: "/dashboard", icon: FiGrid },
  { name: "Transactions", path: "/transactions", icon: FiRepeat },
  { name: "Savings", path: "/savings", icon: MdOutlineSavings },
  { name: "Budgeting", path: "/budgeting", icon: FiPieChart },
  { name: "Analytics", path: "/analytics", icon: FiTrendingUp },
];

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  collapsed,
  onClose,
  onCollapseToggle,
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-30 bg-black/40 backdrop-blur-sm
          transition-opacity duration-300
          lg:hidden
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      />

      <aside
        className={`
          fixed left-0 top-0 z-40
          h-screen
          bg-white dark:bg-gray-800
          shadow-lg p-4
          flex flex-col justify-between
          transform transition duration-300
          ${collapsed ? "w-20" : "w-50"}
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo + Collapse Button */}
        <div>
          <div className="my-2 px-2 flex items-center justify-between text-2xl">
            <div className={`flex items-center gap-2 ${collapsed ? "justify-center" : ""}`}>
              <span className="text-4xl">∞</span>
              {!collapsed && <span className="font-semibold text-lg">Tracker</span>}
            </div>

            {/* Desktop collapse toggle */}
            <button
              onClick={onCollapseToggle}
              className="hidden lg:flex items-center justify-center p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition ease-in-out"
            >
              {collapsed ? <FiChevronsRight size={20} /> : <FiChevronsLeft size={20} />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-1 mt-8">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      group flex items-center gap-3
                      px-2 py-2.5 rounded-xl
                      text-sm font-medium
                      transition-all duration-300
                      text-gray-700 dark:text-gray-200
                      hover:bg-gray-100 dark:hover:bg-gray-700
                      ${isActive ? "bg-gray-200 dark:bg-gray-700" : ""}
                      ${collapsed ? "justify-center" : ""}
                    `
                  }
                >
                  <Icon className="text-lg opacity-80 group-hover:opacity-100" />
                  {!collapsed && <span>{link.name}</span>}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
