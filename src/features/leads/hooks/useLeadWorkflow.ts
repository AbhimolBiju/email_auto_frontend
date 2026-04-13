import { useCallback, useMemo, useState } from "react";
import type { Step } from "../components/StepProgressBar";
import type { Lead, Stage } from "../types/types";

const HEALTH_STEPS: Step[] = [
  { id: 1, label: "New Lead", color: "#FE4023" },
  { id: 2, label: "Assigned", color: "#F83200" },
  { id: 3, label: "Non Contactable-1", color: "#F85700" },
  { id: 4, label: "Non Contactable-2", color: "#F87400" },
  { id: 5, label: "Non Contactable-3", color: "#F8A900" },
  { id: 6, label: "Contactable", color: "#D2C400" },
  { id: 7, label: "Requirement Gathering", color: "#B1C900" },
  { id: 8, label: "Sales Qualified Lead", color: "#66C501" },
];

const STAGE_TO_STEP: Record<Stage, number> = {
  new_lead: 1,
  assigned: 2,
  non_contactable_1: 3,
  non_contactable_2: 4,
  non_contactable_3: 5,
  contactable: 6,
  requirement_gathering: 7,
  sales_qualified_lead: 8,
};

const useLeadWorkflow = (lead?: Lead) => {
  // null = user hasn't clicked anything yet (uncontrolled)
  const [userSelectedStep, setUserSelectedStep] = useState<number | null>(null);

  // Derive from lead.stage when user hasn't manually clicked
  const currentActiveStep =
    userSelectedStep ?? (lead?.stage ? (STAGE_TO_STEP[lead.stage] ?? 1) : 1);

  const handleStepChange = useCallback((id: number) => {
    setUserSelectedStep(id);
  }, []);

  const nextStep = useCallback(() => {
    setUserSelectedStep((prev) =>
      Math.min(HEALTH_STEPS.length, (prev ?? currentActiveStep) + 1),
    );
  }, [currentActiveStep]);

  const prevStep = useCallback(() => {
    setUserSelectedStep((prev) => Math.max(1, (prev ?? currentActiveStep) - 1));
  }, [currentActiveStep]);

  const activeStep = useMemo(
    () =>
      HEALTH_STEPS.find((s) => s.id === currentActiveStep) ?? HEALTH_STEPS[0],
    [currentActiveStep],
  );

  return {
    currentSteps: HEALTH_STEPS,
    currentActiveStep,
    activeStep,
    handleStepChange,
    nextStep,
    prevStep,
  };
};

export default useLeadWorkflow;
