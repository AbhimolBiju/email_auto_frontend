

// import React from 'react';
// import type { SummaryCardProps } from "../types";


export const SummaryCard = ({ icon: Icon, label, value, colorClass }) => {
  return (
    <div 
      style={{ width: '160px', height: '110px' }}
      className="bg-white rounded-[12px] shadow-lg border border-slate-100 flex flex-col items-center justify-center flex-shrink-0 transition-all relative overflow-hidden"
    >
      {/* Top Accent Bar */}
      <div 
        style={{ 
          backgroundColor: '#584FF7', 
          height: '7px', 
          width: '100%',
          position: 'absolute',
          top: 0,
          left: 0
        }} 
      />

      {/* Content Section */}
      <div className="flex flex-col items-center justify-center pt-2">
        <div className={`p-1.5 rounded-full mb-1 ${colorClass?.bg || 'bg-slate-50'}`}>
          {Icon && <Icon className={`w-4 h-4 ${colorClass?.text || 'text-slate-600'}`} />}
        </div>
        
        <span className="text-slate-500 text-[11px] font-medium text-center leading-tight px-2">
          {label}
        </span>
        
        <span className="text-xl font-bold text-slate-800 leading-none mt-1">
          {value}
        </span>
      </div>
    </div>
  );
};

// /**
//  * Vertical Separator Component
//  * Width: 1px, Height: 44px, Color: #D1D1D6
//  * Margin: 15px on both sides
//  */
// export const CardSeparator = () => (
//   <div className="flex items-center px-[15px]">
//     <div 
//       style={{ 
//         width: '1px', 
//         height: '44px', 
//         backgroundColor: '#D1D1D6' 
//       }} 
//     />
//   </div>
//  );


// import React from 'react';
// import { ClipboardList, FileClock, CheckCircle2 } from "lucide-react";


//  * SummaryCard Component based on your provided code
//  */
// const SummaryCard = ({ icon: Icon, label, value, colorClass }) => {
//   return (
//     <div 
//       style={{ width: '160px', height: '110px' }}
//       className="bg-white rounded-[12px] shadow-lg border border-slate-100 flex flex-col items-center justify-center flex-shrink-0 transition-all relative overflow-hidden"
//     >
//       {/* Top Accent Bar */}
//       <div 
//         style={{ 
//           backgroundColor: '#584FF7', 
//           height: '7px', 
//           width: '100%',
//           position: 'absolute',
//           top: 0,
//           left: 0
//         }} 
//       />

//       {/* Content Section */}
//       <div className="flex flex-col items-center justify-center pt-2">
//         <div className={`p-1.5 rounded-full mb-1 ${colorClass?.bg || 'bg-slate-50'}`}>
//           {Icon && <Icon className={`w-4 h-4 ${colorClass?.text || 'text-slate-600'}`} />}
//         </div>
        
//         <span className="text-slate-500 text-[11px] font-medium text-center leading-tight px-2">
//           {label}
//         </span>
        
//         <span className="text-xl font-bold text-slate-800 leading-none mt-1">
//           {value}
//         </span>
//       </div>
//     </div>
//   );
// };

// /**
//  * Vertical Separator Component
//  * Width: 1px, Height: 44px, Color: #D1D1D6
//  * Margin: 15px on both sides
//  */
// const CardSeparator = () => (
//   <div className="flex items-center px-[15px]">
//     <div 
//       style={{ 
//         width: '1px', 
//         height: '44px', 
//         backgroundColor: '#D1D1D6' 
//       }} 
//     />
//   </div>
// );