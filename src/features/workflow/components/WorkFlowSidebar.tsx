
// import React, { useState } from "react";
// import { ChevronRight, ChevronDown, User, X } from "lucide-react";

// export const WorkflowSidebar = ({ 
//   isOpen, 
//   onClose, 
//   leadName = "Saud Ismail" 
// }: { 
//   isOpen: boolean, 
//   onClose: () => void, 
//   leadName?: string 
// }) => {
//   // State to track which items are expanded
//   const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({
//     4: true // Pre-expand the "Contactable" item by default
//   });

//   const toggleExpand = (id: number) => {
//     setExpandedItems(prev => ({
//       ...prev,
//       [id]: !prev[id]
//     }));
//   };

//   // Activity data with children for all items
//   const activities = [
//     { 
//       id: 0, title: "Lead Created", user: "Joy Abraham", date: "8th Feb, 2026", time: "18:15:25", status: "completed",
//       children: [{ title: "System Generated", user: "Auto Bot", date: "8th Feb, 2026", time: "18:15:20" }]
//     },
//     { 
//       id: 1, title: "Assigned", user: "Joy Abraham", date: "9th Feb, 2026", time: "12:15:25", status: "completed",
//       children: [{ title: "Assigned to Joy", user: "Admin", date: "9th Feb, 2026", time: "12:00:00" }]
//     },
//     { 
//       id: 2, title: "Non-Contactable-1", user: "Joy Abraham", date: "10th Feb, 2026", time: "14:21:34", status: "completed",
//       children: [{ title: "Call Unanswered", user: "Joy Abraham", date: "10th Feb, 2026", time: "14:15:00" }]
//     },
//     { 
//       id: 3, title: "Non-Contactable-1", user: "Joy Abraham", date: "15th Feb, 2026", time: "14:21:34", status: "completed",
//       children: [{ title: "Phone Busy", user: "Joy Abraham", date: "15th Feb, 2026", time: "14:10:00" }]
//     },
//     { 
//       id: 4, 
//       title: "Contactable", 
//       user: "Joy Abraham", 
//       date: "25th Feb, 2026", 
//       time: "13:51:12", 
//       status: "active",
//       children: [
//         { title: "Contactable", user: "Joy Abraham", date: "25th Feb, 2026", time: "13:01:00" },
//         { title: "Contactable", user: "Joy Abraham", date: "25th Feb, 2026", time: "11:30:00" },
//       ]
//     },
//     { 
//       id: 5, title: "Requirement Gathering", user: "Joy Abraham", date: "10th Mar, 2026", time: "10:31:00", status: "pending",
//       children: [{ title: "Initial Discovery", user: "Joy Abraham", date: "10th Mar, 2026", time: "10:00:00" }]
//     },
//     { 
//       id: 6, title: "Sales Qualified Leads", user: "Joy Abraham", date: "Yesterday", time: "", status: "upcoming",
//       children: [{ title: "Pending Review", user: "Joy Abraham", date: "Yesterday", time: "17:00:00" }]
//     },
//   ];

//   return (
//     <>
//       {/* Scrollbar Removal Styles */}
//       <style>{`
//         .no-scrollbar::-webkit-scrollbar {
//           display: none;
//         }
//         .no-scrollbar {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//       `}</style>

//       {/* Overlay with Blur */}
//       <div 
//         className={`fixed inset-0 z-[100] backdrop-blur-lg transition-opacity duration-300 ${
//           isOpen ? 'opacity-100 bg-black/30' : 'opacity-0 pointer-events-none'
//         }`} 
//         onClick={onClose}
//       />

//       {/* Sidebar Container */}
      
        
//        {/* <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[110] shadow-2xl transition-transform duration-500 ease-in-out transform ${
//         isOpen ? 'translate-x-0' : 'translate-x-full'
//       } flex flex-col font-sans text-slate-700`}>  */}

//             {/* Sidebar Container with Fixed Specs */}
//                 {/* Sidebar - Updated to be dynamic and responsive */}
//       {/* <div 
//         className={`fixed top-0 right-0 h-full bg-white z-[110] shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.1)] transition-transform duration-500 ease-in-out flex flex-col font-sans text-slate-700 border-l border-slate-100 ${
//           isOpen ? 'translate-x-0' : 'translate-x-full'
//         }`}
//         style={{ width: "220px" }}
//       ></div> */}














//       <div 
//         className={`fixed bg-white z-[110] shadow-2xl transition-all duration-500 ease-in-out flex flex-col font-sans text-slate-700 overflow-hidden border-l border-slate-100 rounded-l-xl ${
//           isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
//         }`}
//         style={{
//           width: '220px',
//           height: '982px',
//           top: '79px',
//           right: isOpen ? '0px' : '-220px',
//           transition: 'right 0.5s ease-in-out, opacity 0.3s ease-in-out'
//         }}
//       >
//         {/* Header */}
//         <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-20">
//           <div className="flex flex-col">
//             <h2 className="text-[14px] font-bold text-[#5c67f2] leading-none">Work Flow</h2>
//             <span className="text-[12px] font-bold text-[#5c67f2] opacity-70">(Lead)</span>
//           </div>
//           {/* Fixed Close Button */}
//           <button 
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onClose();
//             }} 
//             className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-slate-600 cursor-pointer"
//             aria-label="Close sidebar"
//           >
//             <X size={18} />
//           </button>
//         </div>
    

      
        
//         {/* Header */}
//         {/* <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-20">
//           <div className="flex items-center gap-1">
//             <h2 className="text-[18px] font-bold text-[#5c67f2]">Work Flow</h2>
//             <span className="text-[18px] font-bold text-[#5c67f2] opacity-90">(Lead)</span>
//           </div>
//           <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg transition-colors text-slate-500">
//             <X size={22} />
//           </button>
//         </div> */}

//         {/* Content Area - Scrollbar Hidden */}
//         <div className="flex-1 overflow-y-auto px-6 py-6 bg-[#fcfcfd] no-scrollbar">
//           {/* User Profile Header */}
//           <div className="flex items-center gap-3 mb-8">
//             <div className="w-10 h-10 bg-[#7c83fd] rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
//               <User size={24} fill="currentColor" />
//             </div>
//             <div className="flex flex-col">
//                <span className="font-bold text-[17px] text-slate-800 leading-tight">{leadName}</span>
//                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Lead</span>
//             </div>
//           </div>

//           {/* Timeline Wrapper */}
//           <div className="relative ml-2">
//             {/* The continuous vertical line */}
//             <div className="absolute left-[11px] top-4 bottom-4 w-[1px] bg-slate-200" />

//             <div className="space-y-4">
//               {activities.map((item) => {
//                 const isExpanded = !!expandedItems[item.id];
                
//                 return (
//                   <div key={item.id} className="relative">
//                     {/* Activity Row */}
//                     <div className="flex items-start gap-4 relative">
//                       {/* Timeline Node/Button */}
//                       <div className="relative z-10 shrink-0 mt-2">
//                         <button 
//                           onClick={() => toggleExpand(item.id)}
//                           className={`w-[24px] h-[24px] rounded-full border bg-white flex items-center justify-center transition-all shadow-sm cursor-pointer hover:scale-110 active:scale-95 ${
//                             item.status === 'active' 
//                               ? 'border-[#5c67f2] bg-[#5c67f2] text-white' 
//                               : 'border-[#5c67f2] text-[#5c67f2]'
//                           }`}
//                         >
//                           {isExpanded ? <ChevronDown size={14} strokeWidth={3} /> : <ChevronRight size={14} strokeWidth={3} />}
//                         </button>
                        
//                         {/* Horizontal dash to the card */}
//                         <div className="absolute left-[24px] top-1/2 -translate-y-1/2 w-3 h-[1px] bg-slate-200" />
//                       </div>

//                       {/* Info Card */}
//                       <div 
//                         onClick={() => toggleExpand(item.id)}
//                         className={`flex-1 p-4 rounded-xl border transition-all cursor-pointer ${
//                         item.status === 'active' 
//                           ? 'bg-[#f8faff] border-[#e0e4ff] shadow-sm' 
//                           : 'bg-[#f9f9f9] border-transparent hover:bg-slate-100'
//                       }`}>
//                         <h4 className="text-[14.5px] font-bold text-slate-800 leading-none mb-3">{item.title}</h4>
                        
//                         <div className="flex items-center gap-2 mb-1.5">
//                            <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
//                              <User size={12} className="text-slate-500" fill="currentColor" />
//                            </div>
//                            <span className="text-[12.5px] text-slate-600 font-bold">{item.user}</span>
//                         </div>
                        
//                         <div className="text-[11px] text-slate-400 font-bold italic pl-7">
//                           {item.date ? `On ${item.date}; ${item.time}` : 'Yesterday'}
//                         </div>
//                       </div>
//                     </div>

//                     {/* Sub-Items Dropdown */}
//                     {item.children && (
//                       <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
//                         isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
//                       }`}>
//                         <div className="pt-3 space-y-3">
//                           {item.children.map((child, cIdx) => (
//                             <div key={cIdx} className="flex items-start gap-4 relative">
//                               {/* Horizontal branching connector from the main line */}
//                               <div className="absolute left-[11px] top-1/2 -translate-y-1/2 w-6 h-[1px] bg-slate-200" />
                              
//                               <div className="w-[24px] shrink-0" /> {/* Spacer for vertical alignment */}
                              
//                               <div className="flex-1 p-4 rounded-xl border border-transparent bg-[#f9f9f9] ml-2">
//                                 <h4 className="text-[14.5px] font-bold text-slate-800 leading-none mb-3">{child.title}</h4>
//                                 <div className="flex items-center gap-2 mb-1.5">
//                                    <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
//                                      <User size={12} className="text-slate-500" fill="currentColor" />
//                                    </div>
//                                    <span className="text-[12.5px] text-slate-600 font-bold">{child.user}</span>
//                                 </div>
//                                 <div className="text-[11px] text-slate-400 font-bold italic pl-7">
//                                   On {child.date}; {child.time}
//                                 </div>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
      
//     </>
//   );
// };

// export default WorkflowSidebar;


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
    4: true // Pre-expand the "Contactable" item by default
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
      {/* Scrollbar Removal Styles */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Overlay with Blur */}
      {/* <div 
        className={`fixed inset-0 z-[100] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 bg-black/30' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={onClose}
      /> */}
      

      {/* Sidebar Container */}
      <div 
        className={`fixed bg-white z-[110] shadow-2xl transition-all duration-500 ease-in-out flex flex-col font-sans text-slate-700 overflow-hidden border-l border-slate-100 rounded-l-xl ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          width: '220px',
          height: '982px',
          top: '79px',
          right: isOpen ? '0px' : '-220px',
          transition: 'right 0.5s ease-in-out, opacity 0.3s ease-in-out'
        }}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-20">
          <div className="flex flex-col">
            <h2 className="text-[14px] font-bold text-[#5c67f2] leading-none">Work Flow</h2>
            <span className="text-[12px] font-bold text-[#5c67f2] opacity-70">(Lead)</span>
          </div>
          {/* Fixed Close Button */}
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }} 
            className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-slate-600 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Area - Scrollbar Hidden */}
        <div className="flex-1 overflow-y-auto px-4 py-6 bg-[#fcfcfd] no-scrollbar">
          {/* User Profile Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-[#7c83fd] rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
              <User size={16} fill="currentColor" />
            </div>
            <div className="flex flex-col">
               <span className="font-bold text-[12px] text-slate-800 leading-tight">{leadName}</span>
               <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Lead</span>
            </div>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative ml-1">
            {/* The continuous vertical line */}
            <div className="absolute left-[11px] top-4 bottom-4 w-[1px] bg-slate-200" />

            <div className="space-y-4">
              {activities.map((item) => {
                const isExpanded = !!expandedItems[item.id];
                
                return (
                  <div key={item.id} className="relative">
                    {/* Activity Row */}
                    <div className="flex items-start gap-3 relative">
                      {/* Timeline Node/Button */}
                      <div className="relative z-10 shrink-0 mt-1">
                        <button 
                          onClick={() => toggleExpand(item.id)}
                          className={`w-[22px] h-[22px] rounded-full border bg-white flex items-center justify-center transition-all shadow-sm cursor-pointer hover:scale-110 active:scale-95 ${
                            item.status === 'active' 
                              ? 'border-[#5c67f2] bg-[#5c67f2] text-white' 
                              : 'border-[#5c67f2] text-[#5c67f2]'
                          }`}
                        >
                          {isExpanded ? <ChevronDown size={12} strokeWidth={3} /> : <ChevronRight size={12} strokeWidth={3} />}
                        </button>
                        
                        {/* Horizontal dash to the card */}
                        <div className="absolute left-[22px] top-1/2 -translate-y-1/2 w-2 h-[1px] bg-slate-200" />
                      </div>

                      {/* Info Card */}
                      <div 
                        onClick={() => toggleExpand(item.id)}
                        className={`flex-1 p-3 rounded-lg border transition-all cursor-pointer ${
                        item.status === 'active' 
                          ? 'bg-[#f8faff] border-[#e0e4ff] shadow-sm' 
                          : 'bg-[#f9f9f9] border-transparent hover:bg-slate-100'
                      }`}>
                        <h4 className="text-[11px] font-bold text-slate-800 leading-tight mb-2">{item.title}</h4>
                        
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                              <User size={10} className="text-slate-500" fill="currentColor" />
                            </div>
                            <span className="text-[10px] text-slate-600 font-bold">{item.user}</span>
                        </div>
                        
                        <div className="text-[9px] text-slate-400 font-bold italic">
                          {item.date ? `On ${item.date}${item.time ? `; ${item.time}` : ''}` : 'Yesterday'}
                        </div>
                      </div>
                    </div>

                    {/* Sub-Items Dropdown */}
                    {item.children && (
                      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <div className="pt-2 space-y-2">
                          {item.children.map((child, cIdx) => (
                            <div key={cIdx} className="flex items-start gap-3 relative">
                              {/* Horizontal branching connector from the main line */}
                              <div className="absolute left-[11px] top-1/2 -translate-y-1/2 w-4 h-[1px] bg-slate-200" />
                              
                              <div className="w-[22px] shrink-0" /> {/* Spacer for vertical alignment */}
                              
                              <div className="flex-1 p-3 rounded-lg border border-transparent bg-[#f9f9f9] ml-1">
                                <h4 className="text-[11px] font-bold text-slate-800 leading-tight mb-2">{child.title}</h4>
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                                      <User size={10} className="text-slate-500" fill="currentColor" />
                                    </div>
                                    <span className="text-[10px] text-slate-600 font-bold">{child.user}</span>
                                </div>
                                <div className="text-[9px] text-slate-400 font-bold italic">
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

export default WorkflowSidebar;