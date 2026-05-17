import React from "react"; // ✅ REQUIRED

const Header = ({ search, setSearch }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-6 py-4 border-b bg-white">
      {/* Title */}
      <h2 className="text-xl font-semibold text-green-800">
        Pending Assessments
      </h2>

      {/* Search Input */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by product, component, or code..."
        className="w-full md:w-72 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
      />
    </div>
  );
};

export default Header;
