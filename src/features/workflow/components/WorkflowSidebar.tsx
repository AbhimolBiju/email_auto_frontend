import React from "react";

function WorkflowSidebar({ selected }) {
  if (!selected) return null;

  return (
    <div className="fixed right-0 top-0 w-80 h-full bg-white shadow p-4">
      <h3 className="font-bold mb-4">Workflow Timeline</h3>

      {selected.timeline?.map((step, index) => (
        <div key={index} className="mb-3">
          <p className="font-semibold">{step.status}</p>
          <small>{step.date}</small>
        </div>
      ))}
    </div>
  );
}

export default WorkflowSidebar;