import type { Stage } from "../types/types";

export const STAGE_ORDER: Stage[] = [
  "new_lead",
  "assigned",
  "non_contactable_1",
  "non_contactable_2",
  "non_contactable_3",
  "contactable",
  "requirement_gathering",
  "sales_qualified_lead",
];

export const STAGE_LABELS: Record<Stage, string> = {
  new_lead: "New Lead",
  assigned: "Assigned",
  non_contactable_1: "Non Contactable 1",
  non_contactable_2: "Non Contactable 2",
  non_contactable_3: "Non Contactable 3",
  contactable: "Contactable",
  requirement_gathering: "Requirement Gathering",
  sales_qualified_lead: "Sales Qualified Lead",
};

export const STAGE_COLORS: string[] = [
  "#FE4023", // new_lead
  "#F83200", // assigned
  "#F85700", // non_contactable_1
  "#F87400", // non_contactable_2
  "#F8A900", // non_contactable_3
  "#D2C400", // contactable
  "#B1C900", // requirement_gathering
  "#66C501", // sales_qualified_lead
];

export const getStageIndex = (stage: Stage): number =>
  STAGE_ORDER.indexOf(stage);

// Both color and percentage now come from the same index source
export const getColorByIndex = (index: number): string =>
  STAGE_COLORS[index] ?? STAGE_COLORS[0];

export const getProgressByIndex = (index: number): number =>
  ((index + 1) / STAGE_ORDER.length) * 100;

// Kept for StageProgressBar in cards/list
export const getStageColor = (stage: Stage): string =>
  STAGE_COLORS[getStageIndex(stage)] ?? STAGE_COLORS[0];

export const formatRelativeTime = (isoString: string): string => {
  const diff = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  if (mins > 0) return `${mins} min${mins > 1 ? "s" : ""} ago`;
  return "Just now";
};
