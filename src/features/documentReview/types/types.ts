import type { LucideIcon } from "lucide-react";

export type DocumentStatus = 'Verified' | 'Pending' | 'Low-confidence' | 'Rejected';
export interface DocumentData {
  id: string;
  leadId: string;
  name: string;
  type: string;
  product: string;
  date: string;
  confidence: number;
  status: DocumentStatus;
}

export interface StatsCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  iconColor: string;
  topBorderColor?: string;
}

export interface StatusBadgeProps {
  status: DocumentStatus;
}

export interface ConfidenceBadgeProps {
  score: number;
}

export interface DocumentModalProps {
  document: DocumentData | null;
  onClose: () => void;
}