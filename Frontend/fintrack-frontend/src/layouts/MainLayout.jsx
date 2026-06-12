import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const MainLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();



  const isActive = (path) => location.pathname === path;

  const menuItemClass = (path) =>
    `cursor-pointer p-2 rounded-md transition ${
      isActive(path)
        ? "text-[var(--color-primary)] bg-[var(--color-primary-light)] font-medium"
        : "text-[var(--color-text-light)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]/40"
    }`;

  return (
    <div className="min-h-screen flex bg-(--color-bg) text-(--color-text)">

      {/* Sidebar */}
      <aside className="w-64 bg-(--color-surface) border-r border-(--color-border) p-5">

        {/* Logo */}
        <h2
          onClick={() => navigate("/dashboard")}
          className="text-lg font-semibold text-(--color-primary) mb-8 cursor-pointer"
        >
          FinTrackPro
        </h2>

        {/* Menu */}
        <nav className="space-y-2 text-sm">

          <p onClick={() => navigate("/dashboard")} className={menuItemClass("/dashboard")}>
            Dashboard
          </p>

          <p onClick={() => navigate("/expenses")} className={menuItemClass("/expenses")}>
            Expenses
          </p>

          <p onClick={() => navigate("/budgets")} className={menuItemClass("/budgets")}>
            Budgets
          </p>

          <p onClick={() => navigate("/analytics")} className={menuItemClass("/analytics")}>
            Analytics
          </p>

          <p onClick={() => navigate("/transactions")} className={menuItemClass("/transactions")}>
            Transactions
          </p>

          <p onClick={() => navigate("/profile")} className={menuItemClass("/profile")}>
            Profile
          </p>

      

        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto bg-(--color-bg)">
        {children}
      </main>

    </div>
  );
};

export default MainLayout;