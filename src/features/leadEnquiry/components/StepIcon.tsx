import { cn } from "@/lib/utils";

interface Props {
  step: number;
  isActive: boolean;
  isCompleted: boolean;
  activeColor?: string;
  innerActiveColor?: string;
}

const StepIcon = ({
  step,
  isActive,
  isCompleted,
  activeColor = "#5D5FEF",
  innerActiveColor = "#6366F1",
}: Props) => {
  return (
    <div
      className={cn(
        "relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] bg-white transition-all duration-300",
        isActive ? "shadow-sm" : "border-[#E0E0E0]",
      )}
      style={{ borderColor: isActive ? activeColor : undefined }}
    >
      <div
        className={cn(
          "flex items-center justify-center w-7.5 h-7.5 rounded-full text-white text-sm font-bold transition-all duration-300",
          !isActive && isCompleted && "bg-[#B2B4FF]",
          !isActive && !isCompleted && "bg-[#D1D1D1]",
        )}
        style={{ backgroundColor: isActive ? innerActiveColor : undefined }}
      >
        {step}
      </div>
    </div>
  );
};

export default StepIcon;
