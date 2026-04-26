import type { LucideIcon } from "lucide-react";

export type DocumentStatus = 'Verified' | 'Pending' | 'Low-confidence' | 'Rejected';
export interface DocumentData {
  id: string;
  rawId: number;
  leadId: string;
  name: string;
  type: string;
  product: string;
  date: string;
  confidence: number;
  status: DocumentStatus;
  fileUrl?: string | null;
  fileType?: string | null;
  path?: string;
  source?: string | null;
  ocrStatus?: string;
  ocrResponse?: Record<string, unknown> | null;
  ocrData?: Record<string, unknown> | null;
}

export interface DocumentStats {
  total_documents: number;
  verified_count: number;
  pending_review: number;
  rejected_count: number;
  low_confidence_count: number;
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
  onFetchOcr?: (document: DocumentData) => void;
  isFetchingOcr?: boolean;
  onReplaceDocument?: (document: DocumentData, file: File) => void;
  isReplacingDocument?: boolean;
  onApprove?: (document: DocumentData) => void;
  onReject?: (document: DocumentData) => void;
  isUpdatingStatus?: boolean;
}
