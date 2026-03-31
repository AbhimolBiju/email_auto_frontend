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