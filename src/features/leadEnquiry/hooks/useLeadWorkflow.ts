import type { Step } from "@/components/ui/Stepper";
import { useCallback, useMemo, useState } from "react";

const useLeadWorkflow = () => {
  const healthSteps: Step[] = useMemo(
    () => [
      { id: 1, label: "New Lead" },
      { id: 2, label: "Assigned" },
      { id: 3, label: "Non Contactable-1" },
      { id: 4, label: "Non Contactable-2" },
      { id: 5, label: "Non Contactable-3" },
      { id: 6, label: "Contactable" },
      { id: 7, label: "Requirement Gathering" },
      { id: 8, label: "Sales Qualified Lead" },
    ],
    [],
  );

  const lifeSteps: Step[] = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        label: `Stage ${i + 1}`,
      })),
    [],
  );

  const [activePage, setActivePage] = useState<"health" | "life">("health");
  const [healthStep, setHealthStep] = useState(1);
  const [lifeStep, setLifeStep] = useState(1);

  const currentSteps = activePage === "health" ? healthSteps : lifeSteps;
  const currentActiveStep = activePage === "health" ? healthStep : lifeStep;

  const handleStepChange = useCallback(
    (id: number) => {
      if (activePage === "health") {
        setHealthStep(id);
      } else {
        setLifeStep(id);
      }
    },
    [activePage],
  );

  const nextState = useCallback(() => {
    const maxSteps = currentSteps.length;
    handleStepChange(Math.min(maxSteps, currentActiveStep + 1));
  }, [currentActiveStep, currentSteps.length, handleStepChange]);

  const prevState = useCallback(() => {
    handleStepChange(Math.max(1, currentActiveStep - 1));
  }, [currentActiveStep, handleStepChange]);

  return {
    activePage,
    setActivePage,
    currentSteps,
    currentActiveStep,
    handleStepChange,
    nextState,
    prevState,
  };
};

export default useLeadWorkflow;
