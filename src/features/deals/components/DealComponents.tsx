// import React from "react";
// import LeadSource from "./LeadSource";

// const DealComponents = () => {
//   return (
//     <div>
//       <div>

//       </div>
//       <div className="flex flex-wrap -mx-2">
//         <div className="w-full md:w-1/4 px-2 mb-4">
//           <LeadSource />
//         </div>
//         <div className="w-full md:w-1/4 px-2 mb-4">
//           <LeadSource />
//         </div>
//         <div className="w-full md:w-1/4 px-2 mb-4">
//           <LeadSource />
//         </div>
//         <div className="w-full md:w-1/4 px-2 mb-4">
//           <LeadSource />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DealComponents;

import { useState } from "react";
import LeadSource from "./LeadSource";
import type { Card } from "../types";
import { ChevronLeft, ChevronRight } from "lucide-react"; // Install lucide-react or use SVGs

// Mocking 17 cards
const MOCK_DATA: Card[] = Array.from({ length: 17 }).map((_, i) => ({
  id: 83700 + i,
  title: `Website Enquiry "Form ${i + 1}"`,
  description: `Description for form ${i + 1}`,
  category: i % 2 === 0 ? "Potential Customer" : "Awaiting Docs",
  value: Math.floor(Math.random() * 200000).toString(),
  colorClass:
    i % 3 === 0
      ? "bg-orange-600"
      : i % 3 === 1
        ? "bg-red-800"
        : "bg-orange-500",
  count: 49,
  responsiblePerson: {
    name: "Jibin Joseph",
    avatar: "https://i.pravatar.cc/40",
  },
  source: "Website Enquiry New",
  modifiedDate: "01/03/2026 10:30:57 am",
}));

const STAGES = [
  "Potential Customer",
  "Awaiting Additional Documents",
  "Quotation",
  "Follow up",
  "High Value Leads",
  "Hot/Responded",
  "Documentation Request",
  "Insurer Submission",
  "Pending with Insurer",
  "Payment Collection",
  "Payment Pending",
  "Payment Done",
  "Policy Issuance",
  "Billing",
  "Lost Cases & Future Prospects",
];

const DealComponents = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsToShow = 5; // how many cards shown by default
  const cardWidth = 240; // card viewport width

  const next = () => {
    if (currentIndex < MOCK_DATA.length - itemsToShow) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="w-full bg-white px-6 py-4">
      {/* Stage Indicator (as screenshot reference) */}
      <div className="overflow-x-auto pb-3 mb-4">
        <div className="flex gap-3 min-w-max items-center">
          {STAGES.map((stage, index) => (
            <div
              key={stage}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white px-3 py-2 shadow-sm"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-indigo-500 bg-indigo-100 text-xs font-bold text-indigo-700">
                {index + 1}
              </div>
              <span className="text-xs text-gray-700">{stage}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center items-center gap-4 mb-4">
        <button
          onClick={prev}
          disabled={currentIndex === 0}
          className="flex flex-col items-center p-2 rounded-full border border-indigo-200 bg-white shadow-sm disabled:opacity-40 hover:bg-indigo-50 transition"
        >
          <ChevronLeft className="w-5 h-5 text-indigo-600" />
          <span className="text-[10px] text-gray-500 uppercase">Prev</span>
        </button>

        <button
          onClick={next}
          disabled={currentIndex >= MOCK_DATA.length - itemsToShow}
          className="flex flex-col items-center p-2 rounded-full border border-indigo-200 bg-white shadow-sm disabled:opacity-40 hover:bg-indigo-50 transition"
        >
          <ChevronRight className="w-5 h-5 text-indigo-600" />
          <span className="text-[10px] text-gray-500 uppercase">Next</span>
        </button>
      </div>

      {/* Carousel Container*/}
      <div className="w-full overflow-x-auto mb-4 pb-2">
        <div
          className="inline-flex gap-2 transition-transform duration-500 ease-in-out"
          style={{
            minWidth: `${itemsToShow * cardWidth + 40}px`,
            transform: `translateX(-${currentIndex * cardWidth}px)`,
          }}
        >
          {MOCK_DATA.map((card) => (
            <div
              key={card.id}
              className="shrink-0"
              style={{ width: `${cardWidth}px` }}
            >
              <LeadSource card={card} />
            </div>
          ))}
        </div>
      </div>

      {/* Paging Info */}
      <div className="text-center mt-3 text-xs text-gray-600">
        Showing {Math.min(itemsToShow, MOCK_DATA.length - currentIndex)} of{" "}
        {MOCK_DATA.length} deals (starting at {currentIndex + 1})
      </div>
    </div>
  );
};

export default DealComponents;
