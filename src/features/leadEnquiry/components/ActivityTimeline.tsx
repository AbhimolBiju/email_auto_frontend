import { cn } from "@/lib/utils";
import { Check, MessageSquare, Plus, User } from "lucide-react";
import { useState } from "react";

const ActivityTimeline = () => {
  const [activeInteractionTab, setActiveInteractionTab] = useState("Comment");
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
    <div className="space-y-6">
      {/* Interaction Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-100 bg-white px-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveInteractionTab(tab)}
              className={cn(
                "px-4 py-4 text-[13px] font-bold border-b-2 transition-all",
                activeInteractionTab === tab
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

      {/* Timeline Section */}
      <div className="relative pl-14 pr-2 pt-2">
        <div className="absolute left-6 top-0 bottom-0 w-[1.5px] bg-gray-200" />

        <div className="space-y-8">
          {/* Chat */}
          <div className="relative">
            <div className="absolute -left-13.5 top-2 w-11 h-11 rounded-full bg-[#6CA8D9] flex items-center justify-center text-white ring-8 ring-[#F0F2F5]">
              <MessageSquare size={20} />
            </div>
            <div className="bg-white border border-gray-100 p-4 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-9 h-9 rounded-full bg-[#5D5FEF] border-2 border-white flex items-center justify-center text-white text-[11px] font-bold">
                    SI
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#38BDF8] border-2 border-white flex items-center justify-center text-white">
                    <Plus size={16} />
                  </div>
                </div>
                <span className="text-[14px] font-semibold text-gray-700">
                  Discuss in chat
                </span>
              </div>
            </div>
          </div>

          {/* Things to Do Milestone */}
          <div className="relative flex justify-center py-2">
            <div className="bg-[#56B374] text-white text-[11px] font-bold px-6 py-1.5 rounded-full z-10 shadow-sm uppercase tracking-wide">
              Things to Do
            </div>
          </div>

          {/* New Activity */}
          <div className="relative">
            <div className="absolute -left-13.5 top-2 w-11 h-11 rounded-full bg-[#56B374] flex items-center justify-center text-white ring-8 ring-[#F0F2F5]">
              <Plus size={22} />
            </div>
            <div className="bg-white border border-gray-100 p-5 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#56B374] flex items-center justify-center text-white shrink-0 cursor-pointer">
                <Plus size={22} />
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-bold text-gray-800">
                  Add New Activity
                </span>
                <span className="text-[12px] text-gray-400 italic font-medium">
                  Plan your next action on the lead to never forget the customer
                </span>
              </div>
            </div>
          </div>

          {/* Email Log */}
          <div className="relative">
            <div className="absolute -left-13.5 top-2 w-11 h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#5D5FEF] ring-8 ring-[#F0F2F5]">
              <Check size={18} />
            </div>
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm relative">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-bold text-gray-800">
                    Email opened
                  </span>
                  <span className="text-[12px] text-gray-400 font-medium">
                    8:40 pm
                  </span>
                </div>
                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                  <User size={18} />
                </div>
              </div>
              <p className="text-[13px] text-gray-500 leading-relaxed font-medium">
                Subject Your Insurancehub.ae request - one quick step for a fast
                quote
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityTimeline;
