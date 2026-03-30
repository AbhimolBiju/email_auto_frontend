import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface Props {
  step: number;
  isActive: boolean;
  isCompleted: boolean;
  activeColor?: string;
  innerActiveColor?: string;
}

const StepIcon: React.FC<Props> = ({
  step,
  isActive,
  isCompleted,
  activeColor = "#5D5FEF",
  innerActiveColor = "#6366F1",
}) => {
  return (
    <div
      className={cn(
        "relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] bg-white transition-all duration-300",
        isActive ? "shadow-sm" : "border-[#E0E0E0]",
        isCompleted && !isActive && "border-[#5D5FEF]",
      )}
      style={{
        borderColor: isActive
          ? activeColor
          : isCompleted
            ? "#5D5FEF"
            : undefined,
      }}
    >
      <div
        className={cn(
          "flex items-center justify-center w-7.5 h-7.5 rounded-full text-white text-sm font-bold transition-all duration-300",
          !isActive && isCompleted && "bg-[#5D5FEF]",
          !isActive && !isCompleted && "bg-[#D1D1D1]",
        )}
        style={{ backgroundColor: isActive ? innerActiveColor : undefined }}
      >
        {isCompleted && !isActive ? <Check size={16} strokeWidth={4} /> : step}
      </div>
    </div>
  );
};

export default StepIcon;
