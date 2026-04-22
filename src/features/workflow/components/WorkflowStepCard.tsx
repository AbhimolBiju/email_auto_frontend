import type { FC } from "react";
import type { WorkflowStepCardProps } from "../types/types";

export const WorkflowStepCard: FC<WorkflowStepCardProps> = ({
  id,
  label,
  count,
  icon: Icon,
  isActive = false,
}) => (
  <div
    style={{ height: "90px", borderRadius: "12px", borderWidth: "1px" }}
    className={`relative bg-white flex items-center shrink-0 cursor-pointer transition-all flex-1 min-w-0
    ${
      isActive
        ? "border-[#514EF3] shadow-[0_8px_20px_rgba(81,78,243,0.12)]"
        : "border-[#E5E7EB] shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_15px_rgba(0,0,0,0.06)]"
    }`}
  >
    <div className="flex items-center gap-2 xl:gap-3 pl-2 xl:pl-3 pr-1 w-full ">
      <div className="relative shrink-0 scale-90 xl:scale-100">
        <div className="w-[44px] h-[44px] xl:w-[48px] xl:h-[48px] rounded-full bg-[#F2F3FF] flex items-center justify-center">
          <Icon className="w-4 h-4 xl:w-6 xl:h-6 text-[#6B6ACC]" />
        </div>
        <div className="absolute -top-1 -left-1 bg-[#6B6ACC] text-white text-[9px] xl:text-[10px] w-[18px] h-[18px] xl:w-[20px] xl:h-[20px] rounded-full flex items-center justify-center font-bold border-2 border-white">
          {id}
        </div>
      </div>

      <div className="flex flex-col min-w-0 overflow-hidden">
        <span className="text-[12px] xl:text-[14px] text-[#555] font-medium leading-tight mb-0.5 truncate">
          {label}
        </span>
        <span className="text-[11px] xl:text-[13px] text-[#6C66D2] font-bold relative inline-block whitespace-nowrap self-start">
          {count} {count === 1 ? "Task" : "Tasks"}
          <div className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-[#584FF7]" />
        </span>
      </div>
    </div>
  </div>
);
