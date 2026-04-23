import {
  ChevronRight,
  Clock,
  MoreVertical,
  PhoneCall,
  User,
  X,
} from "lucide-react";
import { WORKFLOW_HISTORY } from "../constants/Constants";
import { useState, type FC, type SetStateAction } from "react";
import type { WorkflowSidebarProps } from "../types/types";

export const WorkflowSidebar: FC<WorkflowSidebarProps> = ({
  isOpen,
  onClose,
  customerName,
}) => {
  return (
    <div
      style={{
        width: "220px",
        // Reduced height + top offset (adjust these values as needed)
        height: "calc(100vh - 64px)", // ← Change this
        top: "64px", // ← Change this (header height)
        right: isOpen ? "0" : "-220px",
        opacity: 1,
      }}
      className={`fixed bg-white shadow-[-4px_0_15px_rgba(0,0,0,0.05)] z-[999] 
                  transition-all duration-300 ease-in-out flex flex-col 
                  border-l border-gray-100 overflow-hidden`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 shrink-0">
        <h3 className="text-[#514EF3] font-bold text-[14px]">
          Work Flow <span className="font-normal text-[13px] ml-1">(Lead)</span>
        </h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-full bg-[#514EF3] flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-white" />
          </div>
          <span className="text-[13px] font-bold text-gray-800 truncate">
            {customerName || "Customer"}
          </span>
        </div>

        <div className="relative ml-2 space-y-4">
          <div className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-gray-300" />

          {WORKFLOW_HISTORY.map((item, idx) => (
            <div key={idx} className="relative pl-7">
              <div
                className={`absolute left-0 top-1 w-[15px] h-[15px] rounded-full border bg-white z-10 flex items-center justify-center transition-all
                ${item.active ? "border-[#514EF3] bg-[#514EF3]" : "border-[#514EF3]"}`}
              >
                {item.active ? (
                  <ChevronRight className="w-2.5 h-2.5 text-blue-500" />
                ) : (
                  <ChevronRight className="w-2.5 h-2.5 text-[#514EF3]" />
                )}
              </div>

              <div className="bg-[#F9FAFB] rounded-lg p-3 border border-transparent hover:border-gray-200 transition-all">
                <h4 className="text-[12px] font-bold text-gray-800 leading-tight mb-1">
                  {item.status}
                </h4>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1">
                    <div className="w-3.5 h-3.5 rounded-full bg-gray-400 flex items-center justify-center">
                      <User className="w-2 h-2 text-white" />
                    </div>
                    <span className="text-[10px] text-gray-500">
                      {item.user}
                    </span>
                  </div>
                  <span className="text-[9px] text-gray-400 ml-4.5">
                    {item.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
