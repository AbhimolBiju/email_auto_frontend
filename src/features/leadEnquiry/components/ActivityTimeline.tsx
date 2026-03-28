import { cn } from "@/lib/utils";
import { Check, Info, MessageSquare, Plus, User } from "lucide-react";
import { useState } from "react";

const ActivityTimeline: React.FC = () => {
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

      <div className="space-y-6">
        {/* Card 1: Comment Section */}
        <div className="relative">
          {/* Connector Line */}
          <div className="absolute -left-[32px] top-8 w-8 h-[1.5px] bg-[#DDE2E8]" />
          {/* Icon Node */}
          <div className="absolute -left-[54px] top-3 size-[40px] rounded-full bg-[#7DA8D1] flex items-center justify-center text-white ring-8 ring-[#F0F2F5] z-10">
            <MessageSquare size={18} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ml-2">
            <div className="flex border-b border-gray-100 bg-white px-2 overflow-x-auto no-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-4 py-4 text-[13px] font-bold border-b-2 transition-all whitespace-nowrap",
                    activeTab === tab
                      ? "text-[#5D5FEF] border-[#5D5FEF]"
                      : "text-gray-400 border-transparent hover:text-gray-600",
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-6">
              <textarea
                placeholder="Leave a comment"
                className="w-full h-20 bg-transparent text-[14px] italic text-gray-400 focus:ring-0 resize-none outline-none"
              />
            </div>
          </div>
        </div>

        {/* Card 2: Discuss in chat */}
        <div className="relative">
          <div className="absolute -left-[32px] top-8 w-8 h-[1.5px] bg-[#DDE2E8]" />
          <div className="absolute -left-[54px] top-3 size-[40px] rounded-full bg-[#5FB874] flex items-center justify-center text-white ring-8 ring-[#F0F2F5] z-10">
            <MessageSquare size={18} />
          </div>

          <div className="bg-white border border-gray-100 p-4 rounded-2xl flex items-center justify-between shadow-sm ml-2">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="size-9 rounded-full bg-[#5D5FEF] border-2 border-white flex items-center justify-center text-white text-[11px] font-bold">
                  SI
                </div>
                <div className="size-9 rounded-full bg-[#38BDF8] border-2 border-white flex items-center justify-center text-white">
                  <Plus size={16} />
                </div>
              </div>
              <span className="text-[14px] font-bold text-gray-700">
                Discuss in chat
              </span>
            </div>
          </div>
        </div>

        {/* Separator: Things to Do */}
        <div className="relative py-2 flex justify-center">
          {/* Line updated to gray (#DDE2E8) */}
          <div className="h-[2px] bg-[#DDE2E8] absolute left-0 right-0 top-1/2 -translate-y-1/2" />
          <div className="bg-[#56B374] text-white text-[11px] font-bold px-6 py-2 rounded-full z-10 shadow-md uppercase tracking-widest relative">
            Things to Do
          </div>
        </div>

        {/* Card 3: Add New Activity */}
        <div className="relative">
          <div className="absolute -left-[32px] top-10 w-8 h-[1.5px] bg-[#DDE2E8]" />
          <div className="absolute -left-[54px] top-5 size-[40px] rounded-full bg-[#5FB874] flex items-center justify-center text-white ring-8 ring-[#F0F2F5] z-10">
            <Info size={18} />
          </div>

          <div className="bg-white border border-gray-100 p-6 rounded-2xl flex items-center gap-5 shadow-sm ml-2">
            <div className="size-12 rounded-full bg-[#E8F5E9] flex items-center justify-center text-[#56B374] shrink-0">
              <Plus size={24} strokeWidth={3} />
            </div>
            <div className="flex flex-col">
              <span className="text-[15px] font-bold text-gray-800">
                Add New Activity
              </span>
              <span className="text-[13px] text-gray-400 italic font-medium leading-tight mt-1">
                Plan your next action on the lead to never forget the customer
              </span>
            </div>
          </div>
        </div>

        {/* Card 4: Email Opened */}
        <div className="relative">
          <div className="absolute -left-[32px] top-10 w-8 h-[1.5px] bg-[#DDE2E8]" />
          <div className="absolute -left-[54px] top-5 size-[40px] rounded-full bg-white border border-[#DDE2E8] flex items-center justify-center text-[#5D5FEF] ring-8 ring-[#F0F2F5] z-10">
            <Check size={20} />
          </div>

          <div className="bg-white border border-gray-100 p-6 rounded-2xl flex flex-col shadow-sm ml-2">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-bold text-gray-800">
                  Email opened
                </span>
                <span className="text-[12px] text-gray-400 font-medium">
                  8:40 pm
                </span>
              </div>
              <div className="size-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                <User size={16} />
              </div>
            </div>
            <span className="text-[13px] text-gray-500 font-medium leading-snug">
              Subject Your Insurancehub.ae request - one quick step for a fast
              quote
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityTimeline;
