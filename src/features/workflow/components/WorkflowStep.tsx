import type { WorkflowStepProps } from "../types";


// export const WorkflowStep = ({ id, icon: Icon, label, count, isActive }: WorkflowStepProps) => (
//   <div className="flex-1 min-w-[150px] h-full group cursor-pointer">
//     <div className={`relative h-full bg-white rounded-xl px-3 border transition-all duration-200 hover:shadow-md flex items-center gap-3 ${isActive ? 'border-indigo-500 ring-1 ring-indigo-500/10' : 'border-slate-50'}`}>
//       <div className="absolute top-1.5 left-1.5 w-4 h-4 bg-[#6366f1] rounded-full flex items-center justify-center text-[9px] text-white font-bold shadow-sm">
//         {id}
//       </div>
//       <div className="p-2 bg-[#f5f7ff] rounded-full flex-shrink-0">
//         <Icon className="w-4 h-4 text-[#6366f1]" />
//       </div>
//       <div className="flex flex-col text-left overflow-hidden">
//         <p className="text-[11px] font-semibold text-slate-600 leading-tight truncate">{label}</p>
//         <p className="text-[#6366f1] text-[11px] font-bold underline decoration-[#6366f1]/30 underline-offset-4 mt-0.5">
//           {count} Tasks
//         </p>
//       </div>
//     </div>
//   </div>
// );
export const WorkflowStep = ({
  id,
  icon: Icon,
  label,
  count,
  isActive,
}: WorkflowStepProps) => {
  return (
    <div className="flex-1 min-w-[150px] h-full cursor-pointer">
      <div
        className={`relative h-full bg-white rounded-xl px-3 py-2 border flex items-center gap-3
        transition-all duration-200
        shadow-[0_2px_8px_rgba(0,0,0,0.06)]
        hover:shadow-[0_4px_14px_rgba(0,0,0,0.10)]
        border-slate-100
        focus:outline-none focus:ring-0
        ${isActive ? "bg-indigo-50/40" : ""}
        `}
      >
        {/* Step Number */}
        <div className="absolute top-1.5 left-1.5 w-4 h-4 bg-[#6366f1] rounded-full flex items-center justify-center text-[9px] text-white font-bold shadow-sm">
          {id}
        </div>

        {/* Icon */}
        <div className="p-2 bg-[#f5f7ff] rounded-full flex-shrink-0">
          <Icon className="w-4 h-4 text-[#6366f1]" />
        </div>

        {/* Text */}
        <div className="flex flex-col text-left overflow-hidden">
          <p className="text-[11px] font-semibold text-slate-600 truncate">
            {label}
          </p>
          <p className="text-[#6366f1] text-[11px] font-bold underline decoration-[#6366f1]/30 underline-offset-4 mt-0.5">
            {count} Tasks
          </p>
        </div>
      </div>
    </div>
  );
};



