// import type { SummaryCardProps } from "../types";

// export const SummaryCard = ({ icon: Icon, label, value, colorClass }:SummaryCardProps) => (
//   <div 
//     style={{ width: '160px', height: '90px' }}
//     className="bg-white rounded-[12px] shadow-sm border border-slate-100 flex flex-col items-center justify-center flex-shrink-0 transition-all shadow-lg"
//   >
//     <div className={`p-1.5 rounded-full mb-1 ${colorClass.bg}`}>
//       <Icon className={`w-4 h-4 ${colorClass.text}`} />
//     </div>
//     <span className="text-slate-500 text-[11px] font-medium text-center leading-tight px-2">{label}</span>
//     <span className="text-xl font-bold text-slate-800 leading-none mt-1">{value}</span>
//   </div>
// );

import React from 'react';
import type { SummaryCardProps } from "../types";

/**
 * SummaryCard Component
 * Updated with a 7px top accent bar matching the reference specifications.
 */
export const SummaryCard = ({ icon: Icon, label, value, colorClass }: SummaryCardProps) => {
  return (
    <div 
      style={{ width: '160px', height: '110px' }}
      className="bg-white rounded-[12px] shadow-lg border border-slate-100 flex flex-col items-center justify-center flex-shrink-0 transition-all relative overflow-hidden"
    >
      {/* Top Accent Bar 
        Specs: background: #584FF7; height: 7px; width: 160px; top: 0; left: 0;
      */}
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

      {/* Content Section - Adjusted padding to account for the top bar */}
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

