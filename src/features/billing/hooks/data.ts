import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, DollarSign } from 'lucide-react';
import type { Invoice, StatCard, Timeframe } from '../types';

export const useBillingData = () => {
  const [activeTab, setActiveTab] = useState<'Invoices' | 'Reconciliation' | 'Reports'>('Invoices');
  const [activeTimeframe, setActiveTimeframe] = useState('7 days');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = useMemo<StatCard[]>(
    () => [
      { title: 'Total Revenue', value: 'AED 207,400', icon: DollarSign, type: 'revenue' },
      { title: 'Paid', value: '6', icon: CheckCircle2, type: 'paid' },
      { title: 'Pending', value: '4', icon: Clock, type: 'pending' },
      { title: 'Overdue', value: '2', icon: AlertCircle, type: 'overdue' },
    ],
    [],
  );

  const invoices = useMemo<Invoice[]>(
    () => [
      { id: 'INV-001', policyNumber: 'MED-2024-12345', customerName: 'Fatima Ali', premium: 'AED 3,800', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Paid' },
      { id: 'INV-002', policyNumber: 'MOT-2024-67890', customerName: 'Sara Ahmed', premium: 'AED 2,400', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Paid' },
      { id: 'INV-003', policyNumber: 'GRP-2024-11111', customerName: 'Ahmad Mohammed', premium: 'AED 118,000', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Pending' },
      { id: 'INV-004', policyNumber: 'FLT-2024-22222', customerName: 'Mohammed Khalil', premium: 'AED 78,000', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Pending' },
      { id: 'INV-005', policyNumber: 'MED-2024-33333', customerName: 'Ali Hassan', premium: 'AED 5,200', issueDate: '2024-11-22', dueDate: '2024-11-29', status: 'Overdue' },
    ],
    [],
  );

  const filteredInvoices = useMemo(
    () =>
      invoices.filter(
        (inv) =>
          inv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          inv.id.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [invoices, searchQuery],
  );

  return {
    activeTab,
    setActiveTab,
    activeTimeframe,
    setActiveTimeframe,
    searchQuery,
    setSearchQuery,
    stats,
    invoices: filteredInvoices,
  };
};

export const useBillingDashboard = () => {
  const [activeTab, setActiveTab] = useState<'Invoices' | 'Reconciliation' | 'Reports'>('Reports');
  const [activeTimeframe, setActiveTimeframe] = useState<Timeframe>('7 days');

  const reports = useMemo(() => [
    {
      id: 'revenue',
      title: 'Revenue Report',
      metrics: [
        { label: 'This Month', value: 'AED 245,200' },
        { label: 'Last Month', value: 'AED 213,400' },
        { label: 'YTD', value: 'AED 2,456,800' },
      ],
    },
    {
      id: 'reconciliation',
      title: 'Reconciliation Report',
      metrics: [
        { label: 'Match Rate', value: '87%', colorClass: 'text-[#22c55e]' },
        { label: 'Total Variance', value: 'AED 600', colorClass: 'text-[#ef4444]' },
        { label: 'Pending Review', value: '2 items' },
      ],
    },
    {
      id: 'pending',
      title: 'Pending Bills Report',
      metrics: [
        { label: 'This Month', value: 'AED 2,200' },
        { label: 'Last Month', value: 'AED 13,400' },
        { label: 'YTD', value: 'AED 24,800' },
      ],
    },
  ], []);

  return { activeTab, setActiveTab, activeTimeframe, setActiveTimeframe, reports };
};



