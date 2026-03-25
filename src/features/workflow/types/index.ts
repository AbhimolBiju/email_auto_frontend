export interface WorkflowCardsProps {
  setFilter: (value: string) => void;
}














export interface TimelineStep {
  status: string;
  date: string;
}

export interface Workflow {
  timeline: TimelineStep[];
}

export interface WorkflowSidebarProps {
  selected: Workflow | null;
}