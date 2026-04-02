import React from "react";
import AppBreadcrumb from "@/components/ui/AppBreadcrumb";

export const QuotationHeader: React.FC = () => {
  return (
    <div className="mb-6">
      <AppBreadcrumb items={[{ label: "Quotation" }]} />
      <div className="mt-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
          Quotation Orchestrator
        </h1>
        <p className="text-slate-600 text-sm">
          Obtain, normalize and compare quotes from multiple insurers
        </p>
      </div>
    </div>
  );
};

export default QuotationHeader;
