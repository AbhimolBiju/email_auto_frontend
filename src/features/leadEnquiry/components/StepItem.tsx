import { cn } from "@/lib/utils";

interface StepItemProps {
  step: number;
  label: string;
  isActive: boolean;
  isCompleted: boolean;
  onClick: () => void;
}

const StepItem: React.FC<StepItemProps> = ({
  step,
  label,
  isActive,
  isCompleted,
  onClick,
}) => (
  <div
    className="flex flex-col items-center flex-1 cursor-pointer group"
    onClick={onClick}
  >
    <div className="relative z-10 flex items-center justify-center w-9 h-9">
      {/* Outer Ring for Active State */}
      {isActive && (
        <div className="absolute inset-0 rounded-full border-[1.5px] border-[#5D5FEF] scale-125" />
      )}
      {/* Inner Circle */}
      <div
        className={cn(
          "flex items-center justify-center w-8 h-8 rounded-full text-white text-[13px] font-bold transition-all duration-300",
          isActive
            ? "bg-[#5D5FEF]"
            : isCompleted
              ? "bg-[#B2B4FF]"
              : "bg-[#D1D1D1]",
        )}
      >
        {step}
      </div>
    </div>
    <span
      className={cn(
        "mt-3 text-center text-[11px] leading-tight font-semibold tracking-tight transition-colors px-1",
        isActive ? "text-[#333333]" : "text-[#707070]",
      )}
    >
      {label}
    </span>
  </div>
);

export default StepItem;
