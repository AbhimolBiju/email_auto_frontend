import type { FC } from "react";
import type { StatCardProps } from "../types/types";

export const StatCard = ({ label, value, icon: Icon, color, border }) => (
  <div
    className="bg-white rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col items-center relative overflow-hidden shrink-0"
    style={{ width: "135px", height: "96px" }}
  >
    <div className={`absolute top-0 left-0 w-full h-[6px] ${border}`} />
    <div className="flex flex-col items-center justify-center h-full pt-1 px-2 text-center w-full">
      <div className="w-8 h-8 rounded-full bg-[#F3F2FF] flex items-center justify-center mb-1 shrink-0">
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
      <span className="text-[12px] font-medium text-gray-500 leading-tight block w-full">
        {label}
      </span>
      <span className="text-[20px] font-bold text-[#444] leading-none mt-1 block w-full">
        {value}
      </span>
    </div>
  </div>
);
