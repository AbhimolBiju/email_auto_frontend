import { CheckCircle2 } from "lucide-react";

export const WorkflowItem = ({
  label,
  isCompleted,
}: {
  label: string;
  isCompleted: boolean;
}) => (
  <div className="flex items-center justify-between py-2.5">
    <div className="flex items-center gap-4 flex-1">
      <span className="text-sm font-medium text-slate-500 w-44">{label} :</span>
      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden max-w-md">
        <div
          className={`h-full transition-all duration-1000 ${isCompleted ? "w-full bg-emerald-500" : "w-0"}`}
        />
      </div>
    </div>
    <div className="ml-4">
      <CheckCircle2
        className={`w-5 h-5 ${isCompleted ? "text-emerald-500 fill-emerald-50" : "text-slate-200"}`}
      />
    </div>
  </div>
);
