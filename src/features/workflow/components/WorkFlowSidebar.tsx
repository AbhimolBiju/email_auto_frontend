import { ChevronRight, CircleUserRound, User, X } from "lucide-react";

export const WorkflowSidebar = ({ isOpen, onClose, leadName }: { isOpen: boolean, onClose: () => void, leadName: string }) => {
  const activities = [
    { title: "Lead Created", user: "Joy Abraham", date: "8th Feb, 2026", time: "18:15:25", status: "completed" },
    { title: "Assigned", user: "Joy Abraham", date: "9th Feb, 2026", time: "12:15:25", status: "completed" },
    { title: "Non-Contactable-1", user: "Joy Abraham", date: "10th Feb, 2026", time: "14:21:34", status: "completed" },
    { title: "Non-Contactable-1", user: "Joy Abraham", date: "15th Feb, 2026", time: "14:21:34", status: "completed" },
    { title: "Contactable", user: "Joy Abraham", date: "25th Feb, 2026", time: "13:51:12", status: "current" },
    { title: "Requirement Gathering", user: "Joy Abraham", date: "10th Mar, 2026", time: "10:31:00", status: "pending" },
    { title: "Sales Qualified Leads", user: "Joy Abraham", date: "Yesterday", time: "", status: "upcoming" },
  ];

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/20 backdrop-blur-[2px] z-100 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={onClose}
      />
      <div className={`fixed top-0 right-0 h-full w-full sm:w-100 bg-white z-110 shadow-[-20px_0_50px_rgba(0,0,0,0.1)] transition-transform duration-500 ease-in-out transform ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } flex flex-col`}>
        <div className="px-6 py-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-20">
          <h2 className="text-[18px] font-bold flex items-center gap-2">
            <span className="text-[#5c67f2]">Work Flow</span>
            <span className="text-[#5c67f2] font-semibold opacity-80">(Lead)</span>
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar px-7 py-8 bg-[#fcfcfd]">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 bg-[#5c67f2] rounded-full flex items-center justify-center text-white shadow-md border-4 border-indigo-50">
              <User size={28} fill="currentColor" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-slate-700 text-[18px]">{leadName}</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tight">Active Lead</span>
            </div>
          </div>

          <div className="relative ml-2">
            <div className="absolute left-[9px] top-6 bottom-10 w-[2.5px] bg-slate-100" />
            <div className="space-y-6">
              {activities.map((item, idx) => (
                <div key={idx} className="flex gap-6 relative">
                  <div className="relative z-10 shrink-0 pt-2.5">
                    <div className={`w-5 h-[20px] rounded-full border-2 bg-white flex items-center justify-center transition-all ${
                      item.status === 'current' ? 'border-[#5c67f2] ring-[6px] ring-indigo-50 scale-110' : 'border-[#5c67f2]'
                    }`}>
                       {item.status === 'current' ? <div className="w-2 h-2 rounded-full bg-[#5c67f2]" /> : <ChevronRight size={10} className="text-[#5c67f2] stroke-[4]" />}
                    </div>
                  </div>
                  <div className={`flex-1 p-4 rounded-2xl border transition-all ${
                    item.status === 'current' ? 'bg-white border-indigo-100 shadow-xl shadow-indigo-50' : 'bg-white border-slate-100'
                  }`}>
                    <h4 className="text-[14px] font-bold text-slate-800 mb-2">{item.title}</h4>
                    <div className="flex items-center gap-2 mb-1">
                       <CircleUserRound size={14} className="text-slate-400" />
                       <span className="text-[12px] text-slate-500 font-bold">{item.user}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-bold italic pl-6">On {item.date}; {item.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};