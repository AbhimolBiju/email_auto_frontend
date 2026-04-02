export interface Invoice {
  id: string;
  policyNumber: string;
  customerName: string;
  premium: string;
  issueDate: string;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface ReconciliationItem {
  id: string;
  policyNumber: string;
  customerName: string;
  billedAmount: string;
  insurerAmount: string;
  difference: string;
  diffType: 'Match' | 'Mismatch';
  dueDate: string;
  status: 'Matched' | 'Mismatch' | 'Partial Match';
}

export interface StatData {
  title: string;
  value: string;
  type: 'revenue' | 'paid' | 'pending' | 'overdue';
}