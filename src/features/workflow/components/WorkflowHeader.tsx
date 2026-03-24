import React from "react";

function WorkflowHeader({ setFilter, filter }) {
  const filters = ["7 days", "30 days", "90 days", "This Year"];

  return (
    <div className="flex gap-2 mb-4">
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`px-3 py-1 border rounded ${
            filter === item
              ? "bg-blue-500 text-white"
              : "bg-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default WorkflowHeader;