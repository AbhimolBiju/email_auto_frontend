import type { LucideIcon } from "lucide-react";

export interface StatItem {
  id: number;
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
  border: string;
}

export interface StepItem {
  id: number;
  label: string;
  count: number;
  icon: LucideIcon;
}

export interface WorkflowHistoryItem {
  status: string;
  user: string;
  date: string;
  active: boolean;
}

export interface TableRowData {
  id: string;
  date: string;
  modified: string;
  name: string;
  source: string;
  responsible: string;
  phone: string;
  stage: string;
  progress: number;
}

export interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
  border: string;
}

export interface WorkflowSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  customerName: string;
}



export interface FilterItemProps {
  label: string;
  options: string[];
  defaultValue: string;
}
export interface WorkflowStepCardProps {
  id: number;
  label: string;
  count: number;
  icon: LucideIcon;
  isActive?: boolean;
}

