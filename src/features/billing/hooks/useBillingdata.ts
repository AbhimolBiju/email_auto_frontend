import type { StatData } from "@/features/workflow/types";
import type { Invoice, ReconciliationItem } from "../types";
import { useMemo, useState } from "react";

export const useBillingData = () => {
  const [activeTab, setActiveTab] = useState<'Invoices' | 'Reconciliation' | 'Reports'>('Invoices');
  const [recSubTab, setRecSubTab] = useState<'All' | 'Matched' | 'Mismatches'>('All');
  const [activeTimeframe, setActiveTimeframe] = useState('7 days');
  const [searchQuery, setSearchQuery] = useState('');
  const [isExplorerOpen, setIsExplorerOpen] = useState(false);

  const stats: StatData[] = useMemo(() => [
    { title: 'Total Revenue', value: 'AED 207,400', type: 'revenue' },
    { title: 'Paid', value: '6', type: 'paid' },
    { title: 'Pending', value: '4', type: 'pending' },
    { title: 'Overdue', value: '2', type: 'overdue' },
  ], []);

  const invoices: Invoice[] = [
    { id: 'INV-001', policyNumber: 'MED-2024-12345', customerName: 'Fatima Ali', premium: 'AED 3,800', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Paid' },
    { id: 'INV-002', policyNumber: 'MOT-2024-67890', customerName: 'Sara Ahmed', premium: 'AED 2,400', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Paid' },
    { id: 'INV-003', policyNumber: 'GRP-2024-11111', customerName: 'Ahmad Mohammed', premium: 'AED 118,000', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Pending' },
    { id: 'INV-004', policyNumber: 'FLT-2024-22222', customerName: 'Mohammed Khalil', premium: 'AED 78,000', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Pending' },
    { id: 'INV-005', policyNumber: 'MED-2024-33333', customerName: 'Ali Hassan', premium: 'AED 5,200', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Overdue' },
  ];

  const reconciliationData: ReconciliationItem[] = [
    { id: 'REC-001', policyNumber: 'MED-2024-12345', customerName: 'Fatima Ali', billedAmount: 'AED 3,800', insurerAmount: 'AED 3,800', difference: 'Match', diffType: 'Match', dueDate: '2024-11-29', status: 'Matched' },
    { id: 'REC-002', policyNumber: 'MOT-2024-67890', customerName: 'Sara Ahmed', billedAmount: 'AED 2,400', insurerAmount: 'AED 2,400', difference: 'AED 500', diffType: 'Mismatch', dueDate: '2024-11-29', status: 'Mismatch' },
    { id: 'REC-003', policyNumber: 'GRP-2024-11111', customerName: 'Ahmad Mohammed', billedAmount: 'AED 118,000', insurerAmount: 'AED 118,000', difference: 'Match', diffType: 'Match', dueDate: '2024-11-29', status: 'Matched' },
    { id: 'REC-004', policyNumber: 'FLT-2024-22222', customerName: 'Mohammed Khalil', billedAmount: 'AED 78,000', insurerAmount: 'AED 78,000', difference: 'AED 100', diffType: 'Mismatch', dueDate: '2024-11-29', status: 'Partial Match' },
    { id: 'REC-005', policyNumber: 'MED-2024-33333', customerName: 'Ali Hassan', billedAmount: 'AED 5,200', insurerAmount: 'AED 5,200', difference: 'Match', diffType: 'Match', dueDate: '2024-11-29', status: 'Matched' },
  ];

  return {
    activeTab, setActiveTab,
    recSubTab, setRecSubTab,
    activeTimeframe, setActiveTimeframe,
    searchQuery, setSearchQuery,
    isExplorerOpen, setIsExplorerOpen,
    stats, invoices, reconciliationData
  };
};
