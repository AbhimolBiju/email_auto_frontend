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

const DealComponents = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsToShow = 5; // How many cards visible at once

  const next = () => {
    if (currentIndex < MOCK_DATA.length - itemsToShow) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="w-full h-auto bg-white overflow-x-hidden px-6 py-4">
      {/* Navigation Buttons */}
      <div className="flex justify-center items-center gap-4 mb-4 max-w-full">
        <button
          onClick={prev}
          disabled={currentIndex === 0}
          className="p-2 rounded-full border border-indigo-200 bg-white shadow-sm disabled:opacity-30 hover:bg-indigo-50 transition"
        >
          <ChevronLeft className="w-6 h-6 text-indigo-600" />
          <span className="text-[10px] block text-gray-400 -mt-1 uppercase">
            prev
          </span>
        </button>

        <button
          onClick={next}
          disabled={currentIndex >= MOCK_DATA.length - itemsToShow}
          className="p-2 rounded-full border border-indigo-200 bg-white shadow-sm disabled:opacity-30 hover:bg-indigo-50 transition"
        >
          <ChevronRight className="w-6 h-6 text-indigo-600" />
          <span className="text-[10px] block text-gray-400 -mt-1 uppercase">
            next
          </span>
        </button>
      </div>

      {/* Carousel Container */}
      <div
        className="overflow-hidden w-full"
        style={{
          marginLeft: "-24px",
          marginRight: "-24px",
          paddingLeft: "24px",
          paddingRight: "24px",
        }}
      >
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 223}px)`,
          }}
        >
          {MOCK_DATA.map((card) => (
            <div key={card.id} className="shrink-0" style={{ width: "223px" }}>
              <LeadSource card={card} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DealComponents;
