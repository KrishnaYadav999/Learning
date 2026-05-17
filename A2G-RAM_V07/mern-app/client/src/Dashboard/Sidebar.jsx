import React, { useMemo } from "react";
import {
  Squares2X2Icon,
  PlusCircleIcon,
  ClockIcon,
  UserGroupIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

export default function Sidebar({
  isOpen,
  activeSection,
  setActiveSection,
  onNavigate, // optional: for mobile auto-close
}) {
  /* =====================================================
     🔐 SAFE USER LOAD
  ===================================================== */
  const user = useMemo(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const isDelegated = user?.isDelegatedUser === true;
  const role = user?.role || "user";

  /* =====================================================
     🔹 MENU DEFINITIONS
  ===================================================== */

  // 🔹 INTERNAL USER MENU
  const fullMenu = [
    { id: "dashboard", label: "Dashboard", icon: Squares2X2Icon },
    { id: "add-product", label: "Add Product", icon: PlusCircleIcon },
    { id: "pending", label: "Pending Assessments", icon: ClockIcon },
    { id: "delegated", label: "Delegated Assessments", icon: UserGroupIcon },
    { id: "completed", label: "Completed Assessments", icon: CheckCircleIcon },
  ];

  // 🔹 DELEGATED USER MENU
  const delegatedMenu = [
    { id: "pending", label: "Pending Assessments", icon: ClockIcon },
    { id: "completed", label: "Completed Assessments", icon: CheckCircleIcon },
  ];

  // 🔹 FUTURE: ADMIN EXTENSION POINT
  const adminExtraMenu = role === "admin"
    ? [
        // add later if needed
        // { id: "admin-panel", label: "Admin Panel", icon: ShieldIcon },
      ]
    : [];

  const menuToRender = isDelegated
    ? delegatedMenu
    : [...fullMenu, ...adminExtraMenu];

  /* =====================================================
     🔹 HANDLER
  ===================================================== */
  const handleClick = (id) => {
    setActiveSection(id);
    if (onNavigate) onNavigate(); // optional sidebar close hook
  };

  /* =====================================================
     🔹 RENDER
  ===================================================== */
  return (
    <aside
      className={`bg-white border-r transition-all duration-300 overflow-hidden
      ${isOpen ? "w-64" : "w-0"}`}
    >
      {/* LOGO */}
      <div className="p-4 text-lg font-bold text-green-700 border-b">
        EPR Manage
      </div>

      {/* MENU */}
      <nav className="px-2 py-3 space-y-1">
        {menuToRender.map((item) => (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            aria-current={activeSection === item.id ? "page" : undefined}
            className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition
              ${
                activeSection === item.id
                  ? "bg-green-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            <span className={`${isOpen ? "block" : "hidden"}`}>
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      {/* FOOTER USER TYPE BADGE */}
      {isOpen && user && (
        <div className="mt-auto p-3 border-t text-xs text-gray-500">
          {isDelegated ? "Delegated User View" : "Internal User View"}
        </div>
      )}
    </aside>
  );
}
