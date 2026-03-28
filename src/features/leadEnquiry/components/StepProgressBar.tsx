import { ChevronLeft } from "lucide-react";

export interface Step {
  id: number;
  label: string;
  color: string;
}

interface StepProgressBarProps {
  steps: Step[];
  currentStep: number;
  title?: string;
  onBack?: () => void;
  onStepClick?: (step: Step) => void;
}

const StepProgressBar = ({
  steps,
  currentStep,
  title,
  onBack,
  onStepClick,
}: StepProgressBarProps) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 w-full">
      {/* Header */}
      {(onBack || title) && (
        <div className="flex items-center gap-3 mb-6 text-sm text-gray-600">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center gap-1 text-indigo-500 hover:text-indigo-700 transition-colors"
            >
              <span className="w-7 h-7 rounded-full border border-indigo-400 flex items-center justify-center">
                <ChevronLeft size={14} />
              </span>
              <span className="font-medium">Back</span>
            </button>
          )}
          {title && (
            <>
              <span className="text-gray-300 text-lg">|</span>
              <span className="text-gray-700 font-medium">{title}</span>
            </>
          )}
        </div>
      )}

      {/* Steps */}
      <div className="relative flex items-start justify-between">
        {/* Connector line */}
        <div className="absolute top-4 left-0 right-0 h-px bg-gray-300 z-0" />

        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;

          return (
            <div
              key={step.id}
              className="relative z-10 flex flex-col items-center gap-2 flex-1"
              onClick={() => onStepClick?.(step)}
              style={{ cursor: onStepClick ? "pointer" : "default" }}
            >
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all
                  ${
                    isActive
                      ? "bg-indigo-500 border-indigo-500 text-white shadow-md shadow-indigo-200"
                      : isCompleted
                        ? "bg-indigo-100 border-indigo-400 text-indigo-500"
                        : "bg-white border-gray-300 text-gray-400"
                  }
                `}
              >
                {step.id}
              </div>
              <span
                className={`text-xs text-center leading-tight max-w-20 ${
                  isActive
                    ? "text-gray-900 font-bold"
                    : isCompleted
                      ? "text-indigo-400 font-medium"
                      : "text-gray-400"
                }`}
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

export default StepProgressBar;
