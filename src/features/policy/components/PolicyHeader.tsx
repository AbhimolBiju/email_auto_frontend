import React from "react";
import AppBreadcrumb from "@/components/ui/AppBreadcrumb";

export const PolicyHeader: React.FC = () => {
  return (
    <div className="mb-6">
      <AppBreadcrumb items={[{ label: "Policy Issuance" }]} />
      <div className="mt-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
          Policy Issuance Orchestrator
        </h1>
        <p className="text-slate-600 text-sm">
          Issue policies, generate payment links, and deliver documents
        </p>
      </div>
    </div>
  );
};

export default PolicyHeader;
