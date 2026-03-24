import React from "react";

const tabs = [
  "Leads",
  "Documents",
  "Quotation",
  "Acceptance",
  "Issuance",
  "Billing",
  "Claims",
];

function WorkflowTabs({ activeTab, setActiveTab }) {
  return (
    <div className="flex gap-3 mb-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 rounded ${
            activeTab === tab
              ? "bg-blue-500 text-white"
              : "bg-gray-200"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default WorkflowTabs;