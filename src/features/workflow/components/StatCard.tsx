// import React from "react";
// import type { StatCardProps } from "../types";

// const StatCard = ({ label, value, icon, colorClass }: StatCardProps) => (
//   <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center flex-1 min-w-[140px]">
//     <div className={`p-2 rounded-lg mb-2 ${colorClass} bg-opacity-10`}>
//       {React.cloneElement(icon as React.ReactElement, { className: colorClass.replace('bg-', 'text-') })}
//     </div>
//     <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{label}</span>
//     <span className="text-2xl font-bold text-slate-800 mt-1">{value}</span>
//   </div>
// );

// export default StatCard;