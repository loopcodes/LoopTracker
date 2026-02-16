import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // track collapse

  return (
    <div className="flex h-screen overflow-hidden font-body bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-300 ease-out">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        collapsed={sidebarCollapsed} // pass collapse state
        onClose={() => setSidebarOpen(false)}
        onCollapseToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main content */}
      <div
        className={`
      flex-1 relative
      ${sidebarCollapsed ? "lg:ml-20" : "lg:ml-50"}
    `}
      >
        {/* Scroll container */}
        <div className="h-full overflow-y-auto">
          {/* Sticky header INSIDE scroll */}
          <Header onMenuClick={() => setSidebarOpen(true)} />

          {/* Content scrolls under header */}
          <main className="p-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
