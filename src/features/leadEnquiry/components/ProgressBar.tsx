import StepItem from "./StepItem";

interface Step {
  id: number;
  label: string;
}

interface ProgressBarProps {
  steps: Step[];
  currentStep: number;
  onStepClick: (stepId: number) => void;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  steps,
  currentStep,
  onStepClick,
}) => {
  const totalSteps = steps.length;
  const progressWidth = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="w-full py-4 px-2 select-none overflow-x-auto no-scrollbar">
      <div className="relative flex items-start justify-between min-w-[900px]">
        {/* Background Track */}
        <div className="absolute top-[18px] left-[5%] right-[5%] h-[2.5px] bg-[#E0E0E0] z-0" />
        {/* Progress Fill */}
        <div
          className="absolute top-[18px] left-[5%] h-[2.5px] z-0 transition-all duration-500 ease-in-out bg-[#B2B4FF]"
          style={{ width: `${progressWidth * 0.9}%` }}
        />
        {steps.map((step) => (
          <StepItem
            key={step.id}
            step={step.id}
            label={step.label}
            isActive={currentStep === step.id}
            isCompleted={currentStep > step.id}
            onClick={() => onStepClick(step.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
