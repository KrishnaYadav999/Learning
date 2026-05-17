import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

/* LAYOUT */
import Sidebar from "./Sidebar";
import DashboardNavbar from "./DashboardNavbar";

/* SECTIONS */
import Dashboard from "./sections/Dashboard";
import AddProduct from "./sections/AddProduct";
import PendingAssessments from "./sections/PendingAssessments";
import DelegatedAssessments from "./sections/DelegatedAssessments";
import CompletedAssessments from "./sections/CompletedAssessments";

const DashboardLayout = () => {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState("dashboard");

  /* =====================================================
     🔐 AUTH CHECK
  ===================================================== */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  /* =====================================================
     🔹 SECTION RENDERER
  ===================================================== */
  const renderSection = () => {
    switch (activeSection) {
      case "add-product":
        return (
          <AddProduct
            onClose={() => setActiveSection("dashboard")}
          />
        );

      case "pending":
        return <PendingAssessments />;

      case "delegated":
        return <DelegatedAssessments />;

      case "completed":
        return <CompletedAssessments />;

      case "dashboard":
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* ================= SIDEBAR ================= */}
      <Sidebar
        isOpen={sidebarOpen}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex flex-col flex-1">
        {/* TOP NAVBAR */}
        <DashboardNavbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* PAGE CONTENT */}
        <main className="flex-1 p-6 overflow-y-auto">
          {renderSection()}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;