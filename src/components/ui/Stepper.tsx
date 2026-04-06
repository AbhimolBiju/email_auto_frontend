import StepIcon from "@/features/leadEnquiry/components/StepIcon";
import type { Step } from "@/features/leadEnquiry/components/StepProgressBar";
import { cn } from "@/lib/utils";

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
  activeColor?: string;
  progressColor?: string;
}

const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  onStepClick,
  activeColor = "#5D5FEF",
  progressColor = "#B2B4FF",
}) => {
  const totalSteps = steps.length;

  // Calculate dynamic offsets for the progress lines
  const offsetPercentage = 100 / (totalSteps * 2);
  const progressWidth =
    ((currentStep - 1) / (totalSteps - 1)) * (100 - 100 / totalSteps);

  return (
    <div className="w-full py-8 px-2 select-none overflow-x-auto no-scrollbar">
      <div className="relative flex items-start justify-between min-w-[950px]">
        {/* Background Track */}
        <div
          className="absolute h-[3.5px] bg-[#E0E0E0] z-0 transition-all"
          style={{
            top: "18px",
            left: `${offsetPercentage}%`,
            right: `${offsetPercentage}%`,
          }}
        />

        {/* Active Progress Fill */}
        <div
          className="absolute h-[3.5px] z-0 transition-all duration-500 ease-in-out"
          style={{
            top: "18px",
            left: `${offsetPercentage}%`,
            width: `${progressWidth}%`,
            backgroundColor: progressColor,
          }}
        />

        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          const isLastStep = index === steps.length - 1;

          return (
            <div
              key={step.id}
              className="flex flex-col items-center flex-1 cursor-pointer group"
              onClick={() => onStepClick?.(step.id)}
            >
              <div className="relative">
                <StepIcon
                  step={step.id}
                  isActive={isActive}
                  isCompleted={isCompleted}
                  activeColor={activeColor}
                  isLastStep={isLastStep}
                />
              </div>

              <span
                className={cn(
                  "mt-4 text-center text-[12px] leading-tight transition-colors duration-200 px-1 max-w-[100px] tracking-tight",
                  isActive
                    ? "text-[#333333] font-bold"
                    : "text-[#707070] font-medium",
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Stepper;
