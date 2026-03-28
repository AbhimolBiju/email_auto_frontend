
// export const WorkflowSidebar = ({ isOpen, onClose, leadName }: { isOpen: boolean, onClose: () => void, leadName: string }) => {  

//   const activities = [
//     { title: "Lead Created", user: "Joy Abraham", date: "8th Feb, 2026", time: "18:15:25", status: "completed" },
//     { title: "Assigned", user: "Joy Abraham", date: "9th Feb, 2026", time: "12:15:25", status: "completed" },
//     { title: "Non-Contactable-1", user: "Joy Abraham", date: "10th Feb, 2026", time: "14:21:34", status: "completed" },
//     { title: "Non-Contactable-1", user: "Joy Abraham", date: "15th Feb, 2026", time: "14:21:34", status: "completed" },
//     { title: "Contactable", user: "Joy Abraham", date: "25th Feb, 2026", time: "13:51:12", status: "current" },
//     { title: "Requirement Gathering", user: "Joy Abraham", date: "10th Mar, 2026", time: "10:31:00", status: "pending" },
//     { title: "Sales Qualified Leads", user: "Joy Abraham", date: "Yesterday", time: "", status: "upcoming" },
//   ];

//   return (
//     <>
//       <div 
//         className={`fixed inset-0 bg-black/20 backdrop-blur-[2px] z-100 transition-opacity duration-300 ${
//           isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
//         }`} 
//         onClick={onClose}
//       />
//       <div className={`fixed top-0 right-0 h-full w-full sm:w-100 bg-white z-110 shadow-[-20px_0_50px_rgba(0,0,0,0.1)] transition-transform duration-500 ease-in-out transform ${
//         isOpen ? 'translate-x-0' : 'translate-x-full'
//       } flex flex-col`}>
//         <div className="px-6 py-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-20">
//           <h2 className="text-[18px] font-bold flex items-center gap-2">
//             <span className="text-[#5c67f2]">Work Flow</span>
//             <span className="text-[#5c67f2] font-semibold opacity-80">(Lead)</span>
//           </h2>
//           <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
//             <X size={22} />
//           </button>
//         </div>

//         <div className="flex-1 overflow-y-auto custom-scrollbar px-7 py-8 bg-[#fcfcfd]">
//           <div className="flex items-center gap-4 mb-10">
//             <div className="w-12 h-12 bg-[#5c67f2] rounded-full flex items-center justify-center text-white shadow-md border-4 border-indigo-50">
//               <User size={28} fill="currentColor" />
//             </div>
//             <div className="flex flex-col">
//               <span className="font-extrabold text-slate-700 text-[18px]">{leadName}</span>
//               <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tight">Active Lead</span>
//             </div>
//           </div>

//           <div className="relative ml-2">
//             <div className="absolute left-[9px] top-6 bottom-10 w-[2.5px] bg-slate-100" />
//             <div className="space-y-6">
//               {activities.map((item, idx) => (
//                 <div key={idx} className="flex gap-6 relative">
//                   <div className="relative z-10 shrink-0 pt-2.5">
//                     <div className={`w-5 h-[20px] rounded-full border-2 bg-white flex items-center justify-center transition-all ${
//                       item.status === 'current' ? 'border-[#5c67f2] ring-[6px] ring-indigo-50 scale-110' : 'border-[#5c67f2]'
//                     }`}>
//                        {item.status === 'current' ? <div className="w-2 h-2 rounded-full bg-[#5c67f2]" /> : <ChevronRight size={10} className="text-[#5c67f2] stroke-[4]" />}
//                     </div>
//                   </div>
//                   <div className={`flex-1 p-4 rounded-2xl border transition-all ${
//                     item.status === 'current' ? 'bg-white border-indigo-100 shadow-xl shadow-indigo-50' : 'bg-white border-slate-100'
//                   }`}>
//                     <h4 className="text-[14px] font-bold text-slate-800 mb-2">{item.title}</h4>
//                     <div className="flex items-center gap-2 mb-1">
//                        <CircleUserRound size={14} className="text-slate-400" />
//                        <span className="text-[12px] text-slate-500 font-bold">{item.user}</span>
//                     </div>
//                     <div className="text-[11px] text-slate-400 font-bold italic pl-6">On {item.date}; {item.time}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };
import React, { useState } from "react";
import { ChevronRight, ChevronDown, User, X } from "lucide-react";

export const WorkflowSidebar = ({ 
  isOpen, 
  onClose, 
  leadName = "Saud Ismail" 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  leadName?: string 
}) => {
  // State to track which items are expanded
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({
    4: true // Pre-expand the "Contactable" item by default as per the screenshot
  });

  const toggleExpand = (id: number) => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Activity data with children for all items
  const activities = [
    { 
      id: 0, title: "Lead Created", user: "Joy Abraham", date: "8th Feb, 2026", time: "18:15:25", status: "completed",
      children: [{ title: "System Generated", user: "Auto Bot", date: "8th Feb, 2026", time: "18:15:20" }]
    },
    { 
      id: 1, title: "Assigned", user: "Joy Abraham", date: "9th Feb, 2026", time: "12:15:25", status: "completed",
      children: [{ title: "Assigned to Joy", user: "Admin", date: "9th Feb, 2026", time: "12:00:00" }]
    },
    { 
      id: 2, title: "Non-Contactable-1", user: "Joy Abraham", date: "10th Feb, 2026", time: "14:21:34", status: "completed",
      children: [{ title: "Call Unanswered", user: "Joy Abraham", date: "10th Feb, 2026", time: "14:15:00" }]
    },
    { 
      id: 3, title: "Non-Contactable-1", user: "Joy Abraham", date: "15th Feb, 2026", time: "14:21:34", status: "completed",
      children: [{ title: "Phone Busy", user: "Joy Abraham", date: "15th Feb, 2026", time: "14:10:00" }]
    },
    { 
      id: 4, 
      title: "Contactable", 
      user: "Joy Abraham", 
      date: "25th Feb, 2026", 
      time: "13:51:12", 
      status: "active",
      children: [
        { title: "Contactable", user: "Joy Abraham", date: "25th Feb, 2026", time: "13:01:00" },
        { title: "Contactable", user: "Joy Abraham", date: "25th Feb, 2026", time: "11:30:00" },
      ]
    },
    { 
      id: 5, title: "Requirement Gathering", user: "Joy Abraham", date: "10th Mar, 2026", time: "10:31:00", status: "pending",
      children: [{ title: "Initial Discovery", user: "Joy Abraham", date: "10th Mar, 2026", time: "10:00:00" }]
    },
    { 
      id: 6, title: "Sales Qualified Leads", user: "Joy Abraham", date: "Yesterday", time: "", status: "upcoming",
      children: [{ title: "Pending Review", user: "Joy Abraham", date: "Yesterday", time: "17:00:00" }]
    },
  ];

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/20 backdrop-blur-[2px] z-[100] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[110] shadow-2xl transition-transform duration-500 ease-in-out transform ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } flex flex-col font-sans text-slate-700`}>
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-20">
          <div className="flex items-center gap-1">
            <h2 className="text-[18px] font-bold text-[#5c67f2]">Work Flow</h2>
            <span className="text-[18px] font-bold text-[#5c67f2] opacity-90">(Lead)</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg transition-colors text-slate-500">
            <X size={22} />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-6 py-6 bg-[#fcfcfd]">
          {/* User Profile Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#7c83fd] rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
              <User size={24} fill="currentColor" />
            </div>
            <div className="flex flex-col">
               <span className="font-bold text-[17px] text-slate-800 leading-tight">{leadName}</span>
               <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Lead</span>
            </div>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative ml-2">
            {/* The continuous vertical line */}
            <div className="absolute left-[11px] top-4 bottom-4 w-[1px] bg-slate-200" />

            <div className="space-y-4">
              {activities.map((item) => {
                const isExpanded = !!expandedItems[item.id];
                
                return (
                  <div key={item.id} className="relative">
                    {/* Activity Row */}
                    <div className="flex items-start gap-4 relative">
                      {/* Timeline Node/Button */}
                      <div className="relative z-10 shrink-0 mt-2">
                        <button 
                          onClick={() => toggleExpand(item.id)}
                          className={`w-[24px] h-[24px] rounded-full border bg-white flex items-center justify-center transition-all shadow-sm cursor-pointer hover:scale-110 active:scale-95 ${
                            item.status === 'active' 
                              ? 'border-[#5c67f2] bg-[#5c67f2] text-white' 
                              : 'border-[#5c67f2] text-[#5c67f2]'
                          }`}
                        >
                          {isExpanded ? <ChevronDown size={14} strokeWidth={3} /> : <ChevronRight size={14} strokeWidth={3} />}
                        </button>
                        
                        {/* Horizontal dash to the card */}
                        <div className="absolute left-[24px] top-1/2 -translate-y-1/2 w-3 h-[1px] bg-slate-200" />
                      </div>

                      {/* Info Card */}
                      <div 
                        onClick={() => toggleExpand(item.id)}
                        className={`flex-1 p-4 rounded-xl border transition-all cursor-pointer ${
                        item.status === 'active' 
                          ? 'bg-[#f8faff] border-[#e0e4ff] shadow-sm' 
                          : 'bg-[#f9f9f9] border-transparent hover:bg-slate-100'
                      }`}>
                        <h4 className="text-[14.5px] font-bold text-slate-800 leading-none mb-3">{item.title}</h4>
                        
                        <div className="flex items-center gap-2 mb-1.5">
                           <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                             <User size={12} className="text-slate-500" fill="currentColor" />
                           </div>
                           <span className="text-[12.5px] text-slate-600 font-bold">{item.user}</span>
                        </div>
                        
                        <div className="text-[11px] text-slate-400 font-bold italic pl-7">
                          {item.date ? `On ${item.date}; ${item.time}` : 'Yesterday'}
                        </div>
                      </div>
                    </div>

                    {/* Sub-Items Dropdown */}
                    {item.children && (
                      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <div className="pt-3 space-y-3">
                          {item.children.map((child, cIdx) => (
                            <div key={cIdx} className="flex items-start gap-4 relative">
                              {/* Horizontal branching connector from the main line */}
                              <div className="absolute left-[11px] top-1/2 -translate-y-1/2 w-6 h-[1px] bg-slate-200" />
                              
                              <div className="w-[24px] shrink-0" /> {/* Spacer for vertical alignment */}
                              
                              <div className="flex-1 p-4 rounded-xl border border-transparent bg-[#f9f9f9] ml-2">
                                <h4 className="text-[14.5px] font-bold text-slate-800 leading-none mb-3">{child.title}</h4>
                                <div className="flex items-center gap-2 mb-1.5">
                                   <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                                     <User size={12} className="text-slate-500" fill="currentColor" />
                                   </div>
                                   <span className="text-[12.5px] text-slate-600 font-bold">{child.user}</span>
                                </div>
                                <div className="text-[11px] text-slate-400 font-bold italic pl-7">
                                  On {child.date}; {child.time}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};


// export default WorkflowSidebar;