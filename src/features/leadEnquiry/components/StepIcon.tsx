import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface Props {
  step: number;
  isActive: boolean;
  isCompleted: boolean;
  activeColor?: string;
  innerActiveColor?: string;
  isLastStep?: boolean;
}

const StepIcon: React.FC<Props> = ({
  step,
  isActive,
  isCompleted,
  activeColor = "#6B6EF9",
  innerActiveColor = "#6B6EF9",
  isLastStep = false,
}) => {
  const shouldShowTick = isCompleted || (isLastStep && isActive);

  return (
    <div
      className={cn(
        "relative z-10 flex items-center justify-center size-9 rounded-full border-[1.5px] bg-white transition-all duration-300",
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
          "flex items-center justify-center size-6 rounded-full text-white text-[14px] font-bold transition-all duration-300",
          !isActive && isCompleted && "bg-[#6B6EF9]",
          !isActive && !isCompleted && "bg-[#D1D3FE]",
        )}
        style={{ backgroundColor: isActive ? innerActiveColor : undefined }}
      >
        {shouldShowTick ? <Check size={16} strokeWidth={4} /> : step}
      </div>
    </div>
  );
};

export default StepIcon;
