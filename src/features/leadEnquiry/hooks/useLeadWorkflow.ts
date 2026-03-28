import { useCallback, useMemo, useState } from "react";
import type { Step } from "../components/StepProgressBar";

const useLeadWorkflow = () => {
  const healthSteps: Step[] = useMemo(
    () => [
      { id: 1, label: "New Lead", color: "#E94E36" },
      { id: 2, label: "Assigned", color: "#C29B4E" },
      { id: 3, label: "Non Contactable-1", color: "#E66331" },
      { id: 4, label: "Non Contactable-2", color: "#EB8838" },
      { id: 5, label: "Non Contactable-3", color: "#F0A941" },
      { id: 6, label: "Contactable", color: "#D1C046" },
      { id: 7, label: "Requirement Gathering", color: "#B8C648" },
      { id: 8, label: "Sales Qualified Lead", color: "#69C36E" },
    ],
    [],
  );

  const lifeSteps: Step[] = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        label: `Stage ${i + 1}`,
        color: "#5D5FEF", // Default color for life steps
      })),
    [],
  );

  const [activePage, setActivePage] = useState<"health" | "life">("health");
  const [healthStep, setHealthStep] = useState(7);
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
