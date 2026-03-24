
import React, { useState } from "react";

import WorkflowHeader from "../components/WorkflowHeader";
import WorkflowCards from "../components/WorkflowCards";
import WorkflowTabs from "../components/WorkflowTabs";
import WorkflowTable from "../components/WorkflowTable";

function Workflow() {
  // ✅ States
  const [filter, setFilter] = useState("7 days");
  const [activeTab, setActiveTab] = useState("Leads");
  const [selected, setSelected] = useState(null);

  // ✅ Dummy Data
  const data = [
    {
      id: 175934,
      name: "Saud Ismail",
      source: "Website Enquiry",
      responsible: "Quality Manager",
      phone: "+9718600",
      stage: "Leads",
    },
    {
      id: 175935,
      name: "Peter John",
      source: "Referral",
      responsible: "Sales Manager",
      phone: "+9718601",
      stage: "Documents",
    },
    {
      id: 175936,
      name: "Arun Kumar",
      source: "Call",
      responsible: "Agent",
      phone: "+9718602",
      stage: "Leads",
    },
  ];

  // ✅ Filter data by tab
  const filteredData = data.filter(
    (item) => item.stage === activeTab
  );

  // ✅ Stats for cards
  const stats = {
    total: data.length,
    pendingCustomer: 2,
    pendingUW: 1,
    completed: 1,
  };

  return (
    <div className="p-4">
      {/* Header */}
      {/* <WorkflowHeader setFilter={setFilter} filter={filter} /> */}
     

      {/* Cards */}
      <WorkflowCards stats={stats} />

      {/* Tabs */}
      <WorkflowTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Table */}
      <WorkflowTable
        data={filteredData}
        onSelect={setSelected}
      />
    </div>
  );
}

export default Workflow;