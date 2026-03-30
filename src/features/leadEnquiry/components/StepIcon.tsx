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
  const showCheckmark = (isCompleted && !isActive) || (isLastStep && isActive);

  return (
    <div
      className={cn(
        "relative z-10 flex items-center justify-center rounded-full border-[1.5px] bg-white transition-all duration-300",
        isActive ? "shadow-sm" : "border-[#E0E0E0]",
        (isCompleted && !isActive) || (isLastStep && isActive)
          ? "border-[#5D5FEF]"
          : "",
      )}
      style={{
        width: "36px",
        height: "36px",
        borderColor: isActive
          ? activeColor
          : (isCompleted && !isActive) || (isLastStep && isActive)
            ? "#5D5FEF"
            : undefined,
      }}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full text-white text-[14px] font-bold transition-all duration-300",
          (!isActive && isCompleted) || (isLastStep && isActive)
            ? "bg-[#6B6EF9]"
            : "",
          (!isActive && !isCompleted) || (isLastStep && !isActive)
            ? "bg-[#D1D3FE]"
            : "",
        )}
        style={{
          width: "24px",
          height: "24px",
          backgroundColor: isActive ? innerActiveColor : undefined,
        }}
      >
        {showCheckmark ? <Check size={18} strokeWidth={4} /> : step}
      </div>
    </div>
  );
};

export default StepIcon;
