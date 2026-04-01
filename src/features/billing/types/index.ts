import type { ElementType } from 'react';

export interface Invoice {
  id: string;
  policyNumber: string;
  customerName: string;
  premium: string;
  issueDate: string;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface StatCard {
  title: string;
  value: string;
  icon: ElementType;
  type: string;
}

export type Timeframe = '7 days' | '30 days' | '90 days' | 'This Year';

export interface MetricItem {
  label: string;
  value: string;
  colorClass?: string;
}

export interface ReportCardProps {
  title: string;
  metrics: MetricItem[];
}
