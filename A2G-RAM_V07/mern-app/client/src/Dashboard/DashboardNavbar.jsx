import React from "react";
import { useNavigate } from "react-router-dom";

export default function DashboardNavbar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="bg-white border-b px-4 py-3 flex justify-between items-center">
      
      {/* Left: Sidebar Toggle */}
      <div className="flex items-center">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={`
            inline-flex items-center justify-center
            h-9 w-9 p-2 rounded-md
            text-green-600 hover:text-green-700
            hover:bg-green-50
            transition-all duration-200
            ${sidebarOpen ? "rotate-180" : "rotate-0"}
          `}
          aria-label="Toggle Sidebar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-panel-left"
          >
            <rect width="18" height="18" x="3" y="3" rx="2"></rect>
            <path d="M9 3v18"></path>
          </svg>
        </button>
      </div>

      {/* Right: Welcome Text + Logout */}
      <div className="flex items-center gap-4">
        <span className="text-gray-700 font-semibold text-sm md:text-base">
          Welcome to EPR Management System
        </span>

        <button
          onClick={handleLogout}
          className="border border-red-600 text-red-600 px-4 py-1 rounded hover:bg-red-50 transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
