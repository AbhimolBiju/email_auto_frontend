import { cn } from "@/lib/utils";
import { Info, MessageSquare, Plus, User } from "lucide-react";
import { MessagesSquare, Eye, Zap } from "lucide-react";
import { useState } from "react";

const DealActivityTimeline: React.FC<{ subject?: string }> = ({ subject }) => {
  const [activeTab, setActiveTab] = useState("Comment");
  const tabs = [
    "Comment",
    "Activity",
    "Message",
    "Task",
    "Booking",
    "Email",
    "Timeslots",
    "More",
  ];

  return (
    <div className="relative pl-16 pr-2">
      {/* Main Continuous Vertical Line */}
      <div className="absolute left-[34px] top-0 bottom-0 w-[1.5px] bg-[#DDE2E8]" />

      <div className="space-y-6 mb-5">
        {/* Card 1: Comment Section */}
        <div className="relative">
          {/* Connector Line */}
          <div className="absolute -left-[32px] top-8 w-8 h-[1.5px] bg-[#DDE2E8]" />

          {/* Icon Node */}
          <div className="absolute -left-[54px] top-3 size-[40px] rounded-full bg-[#7DA8D1] flex items-center justify-center text-white ring-8 ring-[#F0F2F5] z-10">
            <MessageSquare size={18} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ml-2">
            {/* Tab Header */}
            <div className="flex border-b border-gray-100 bg-white px-4 overflow-x-auto no-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-4 py-4 text-[13px] tracking-wide transition-all协议 whitespace-nowrap relative",
                    activeTab === tab
                      ? "text-[#5D5FEF] font-semibold"
                      : "text-gray-500 font-medium hover:text-gray-700",
                  )}
                >
                  {tab}
                  {/* Active Indicator - using absolute positioning for that specific pill look */}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#5D5FEF] rounded-t-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div className="p-6">
              <textarea
                placeholder="Leave a comment"
                className="w-full h-12 bg-transparent text-[16px] italic text-gray-400 focus:ring-0 resize-none outline-none placeholder:text-gray-300"
              />
            </div>
          </div>
        </div>

        {/* Card 2: Add New Activity */}
        <div className="relative">
          {/* Connector Line */}
          <div className="absolute -left-[32px] top-10 w-8 h-[1.5px] bg-[#DDE2E8]" />

          {/* Timeline Icon Node */}
          <div className="absolute -left-[54px] top-5 size-[40px] rounded-full bg-[#1DB469] flex items-center justify-center text-white ring-8 ring-[#F0F2E5] z-10">
            <Plus size={22} strokeWidth={3} />
          </div>

          {/* Main Card */}
          <div className="bg-white border border-gray-100 p-5 rounded-2xl flex items-center gap-4 shadow-sm ml-2">
            {/* Icon Circle */}
            <div className="size-11 rounded-full bg-[#1DB469] flex items-center justify-center text-white shrink-0">
              <Plus size={20} strokeWidth={3} />
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-0.5">
              <span className="text-[14px] font-bold text-[#555555] leading-tight">
                Add New Activity
              </span>
              <span className="text-[14px] italic text-gray-300 font-medium leading-tight">
                Plan your next action on the lead to never forget the customer
              </span>
            </div>
          </div>
        </div>

        {/* Customer Chat Finished Section */}
        <div className="relative">
          {/* Connector Line */}
          <div className="absolute -left-[32px] top-12 w-8 h-[1.5px] bg-[#DDE2E8]" />

          {/* Timeline Icon Node (Blue Chat) */}
          <div className="absolute -left-[54px] top-7 size-[40px] rounded-full bg-[#0091CA] flex items-center justify-center text-white ring-8 ring-[#F0F2F5] z-10">
            <MessagesSquare size={20} />
          </div>

          <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm ml-2 relative">
            {/* Top Right User Icon */}
            <div className="absolute top-4 right-4 text-gray-300">
              <div className="size-8 rounded-full border-2 border-gray-200 flex items-center justify-center">
                <User size={18} />
              </div>
            </div>

            <h3 className="text-[14px] font-bold text-[#555555] mb-4">
              Customer Chat Finished
            </h3>

            {/* Info Grid */}
            <div className="grid grid-cols-[80px_1fr] gap-y-2 text-[13px]">
              <span className="text-gray-400">Name</span>
              <span className="text-[#0091CA] font-medium">IH-Whatsapp</span>

              <span className="text-gray-400">Customer</span>
              <span className="text-[#333333] font-bold">Saudi Ismail</span>
              <span className="hidden">{subject}</span>

              <span className="text-gray-400">Channel</span>
              <span className="text-[#333333] font-bold">Live Chat</span>

              <span className="text-gray-400">Active</span>
              <span className="text-[#333333] font-bold">
                Sales Agent replied 23/09/2025
              </span>
            </div>

            {/* Buttons */}
            <div className="mt-5 flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl text-[13px] font-medium text-gray-500 hover:bg-gray-50 transition">
                <Eye size={16} className="text-gray-400" />
                View
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#6B6EE1] text-white rounded-xl text-[13px] font-medium hover:opacity-90 transition">
                <Zap size={16} />
                Copilot
              </button>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="relative py-2 flex justify-center">
          <div className="h-[2px] bg-[#DDE2E8] absolute left-0 right-0 top-1/2 -translate-y-1/2" />
          <div className="bg-[#ffffff] text-black text-[11px] font-bold px-6 py-2 rounded-full z-10 shadow-md tracking-widest relative">
            August 20
          </div>
        </div>

        {/* Deal Created */}
        <div className="relative">
          {/* Connector Line */}
          <div className="absolute -left-[32px] top-12 w-8 h-[1.5px] bg-[#DDE2E8]" />

          {/* Timeline Icon Node */}
          <div className="absolute -left-[54px] top-7 size-[40px] rounded-full bg-[#9CA3AF] flex items-center justify-center text-white ring-8 ring-[#F0F2F5] z-10">
            <Info size={20} />
          </div>

          <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm ml-2 relative">
            {/* Top Right User Icon */}
            <div className="absolute top-4 right-4 text-gray-300">
              <div className="size-8 rounded-full border-2 border-gray-200 flex items-center justify-center">
                <User size={18} />
              </div>
            </div>

            {/* Header with Title and Time */}
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-[16px] font-bold text-[#444444]">
                Deal Created
              </h3>
              <span className="text-[#CCCCCC] text-[14px]">8:40 pm</span>
            </div>

            {/* Description Text */}
            <div className="text-[15px] text-[#777777] mb-3 leading-relaxed">
              {subject || "Website Enquiry “ Quick Enquiry Form - Health Insurance”"}
            </div>

            {/* Linked Text */}
            <div className="text-[15px] text-[#777777]">
              Based on lead{" "}
              <a
                href="#"
                className="text-[#0091CA] font-medium hover:underline"
              >
                {subject || "Website Enquiry “ Quick Enquiry Form - Health Insurance”"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealActivityTimeline;
