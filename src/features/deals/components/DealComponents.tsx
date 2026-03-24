import React from "react";
import LeadSource from "./LeadSource";

const DealComponents = () => {
  return (
    <div>
      <div className="flex flex-wrap -mx-2">
        <div className="w-full md:w-1/4 px-2 mb-4">
          <LeadSource />
        </div>
        <div className="w-full md:w-1/4 px-2 mb-4">
          <LeadSource />
        </div>
        <div className="w-full md:w-1/4 px-2 mb-4">
          <LeadSource />
        </div>
        <div className="w-full md:w-1/4 px-2 mb-4">
          <LeadSource />
        </div>
      </div>
    </div>
  );
};

export default DealComponents;
