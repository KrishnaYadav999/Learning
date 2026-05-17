import React from "react";

const SearchBox = ({ value, onChange }) => {
  return (
    <input
      className="w-64 px-4 py-2 border rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
      placeholder="Search..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default SearchBox;
