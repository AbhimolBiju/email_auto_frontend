// import React from "react";

// const LeadSource = () => {
//   return (
//     <div>
//       <div>
//       </div>
//       <div className="bg-white rounded-lg shadow p-4">
//         <div
//           className="bg-deal-2 text-white h-[40px] px-6 rounded-2xl pr-10 flex items-center text-sm font-medium"
//           style={{
//             clipPath:
//               "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)",
//             borderRadius: "12px 0 0 12px",
//           }}
//         >
//           Potential Customer (49)
//         </div>

//         <h2 className="text-center">0</h2>
//         <div className="mb-3">
//           <button className="w-full bg-[var(--color-primary-blue-2)] text-white py-2 rounded-lg font-medium shadow-sm hover:opacity-90 transition">
//             + Quick Deal
//           </button>
//         </div>

//         <div className="mb-3">
//           <div className="bg-gray-100 rounded-xl shadow-md border-l-4 border-red-700 p-4 relative">
//             {/* Top Right Count */}
//             <div className="absolute top-3 right-3 bg-gray-300 text-gray-600 text-sm px-2 py-0.5 rounded-full">
//               0
//             </div>

//             {/* Title */}
//             <h3 className="text-[var(--color-primary-blue-2)] font-semibold text-lg leading-snug">
//               Website Enquiry <br />
//               "Quick Enquiry Form - Health Insurance"
//             </h3>

//             {/* Sub Info */}
//             <p className="text-gray-500 mt-2 text-sm">0</p>
//             <p className="text-gray-700 font-semibold">Binoy</p>
//             <p className="text-gray-400 text-sm">yesterday, 2:33 pm</p>

//             {/* ID */}
//             <div className="mt-3">
//               <p className="text-gray-400 text-sm">ID</p>
//               <p className="font-semibold text-gray-800">83706</p>
//             </div>

//             {/* Responsible Person */}
//             <div className="mt-3">
//               <p className="text-gray-400 text-sm">Responsible Person</p>
//               <div className="flex items-center gap-2 mt-1">
//                 <img
//                   src="https://i.pravatar.cc/40"
//                   alt="avatar"
//                   className="w-8 h-8 rounded-full"
//                 />
//                 <span className="text-[var(--color-deal-2)] font-semibold">
//                   Jibin Joseph
//                 </span>
//               </div>
//             </div>

//             {/* Source */}
//             <div className="mt-3">
//               <p className="text-gray-400 text-sm">Source</p>
//               <p className="font-semibold text-gray-800">Website Enquiry New</p>
//             </div>

//             {/* Modified */}
//             <div className="mt-3">
//               <p className="text-gray-400 text-sm">Modified on</p>
//               <p className="font-semibold text-gray-800">
//                 01/03/2026 10:30:57 am
//               </p>
//             </div>

//             {/* Activity */}
//             <div className="mt-3 text-gray-500 font-medium">+ Activity</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LeadSource;

import type { Card } from "../types";

const LeadSource = ({ card }: { card: Card }) => {
  return (
    <div className="w-[215px] flex-shrink-0 p-2">
      <div className="bg-slate-50 rounded-xl shadow-sm border border-gray-200 p-3 h-full">
        {/* Header Ribbon */}
        <div
          className={`${card.colorClass} text-white h-[40px] px-4 flex items-center text-sm font-bold mb-4`}
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 0 100%)",
            borderRadius: "8px 0 0 8px",
          }}
        >
          {card.category} ({card.count})
        </div>

        <h2 className="text-center text-3xl font-light text-gray-600 mb-2">
          {card.value}
        </h2>

        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium mb-4 hover:bg-indigo-700 transition">
          + Quick Deal
        </button>

        {/* Inner Content Card */}
        <div className="bg-white rounded-xl shadow-md border-l-4 border-red-600 p-4 relative">
          <div className="absolute top-3 right-3 bg-gray-200 text-gray-500 text-xs px-2 py-0.5 rounded-full">
            0
          </div>

          <h3 className="text-indigo-800 font-bold text-sm leading-tight mb-2 line-clamp-2">
            {card.title}
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <p className="text-gray-400">Customer</p>
              <p className="font-semibold text-gray-800">Binoy</p>
              <p className="text-gray-400 italic">yesterday, 2:33 pm</p>
            </div>

            <div>
              <p className="text-gray-400">ID</p>
              <p className="font-semibold text-gray-800">{card.id}</p>
            </div>

            <div>
              <p className="text-gray-400">Responsible Person</p>
              <div className="flex items-center gap-2 mt-1">
                <img
                  src={card.responsiblePerson?.avatar}
                  alt="avatar"
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-indigo-600 font-bold truncate">
                  {card.responsiblePerson?.name}
                </span>
              </div>
            </div>

            <div>
              <p className="text-gray-400">Source</p>
              <p className="font-semibold text-gray-800 truncate">
                {card.source}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Modified on</p>
              <p className="font-semibold text-gray-800 truncate">
                {card.modifiedDate}
              </p>
            </div>

            <div className="pt-2 text-gray-400 font-bold cursor-pointer hover:text-gray-600">
              + Activity
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadSource;
