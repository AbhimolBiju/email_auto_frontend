import { BadgeCheck,History, CheckCircle2, ClipboardList, Clock, CreditCard, FileText, Quote, ShieldCheck, UserCheck, Users } from "lucide-react";
import type { StatItem, StepItem, TableRowData, WorkflowHistoryItem } from "../types/types";




export const STATS: StatItem[] = [
  { id: 1, label: 'Total Tasks', value: 6, icon: ClipboardList, color: 'text-[#6B6ACC]', border: 'bg-[#514EF3]' },
  { id: 2, label: 'Pending with Customer', value: 4, icon: Clock, color: 'text-[#F2994A]', border: 'bg-[#514EF3]' },
  { id: 3, label: 'Pending with Underwriter', value: 2, icon: UserCheck, color: 'text-[#F2994A]', border: 'bg-[#514EF3]' },
  { id: 4, label: 'Completed Tasks', value: 6, icon: CheckCircle2, color: 'text-[#27AE60]', border: 'bg-[#514EF3]' },
];

export const STEPS: StepItem[] = [
  { id: 1, label: 'Leads', count: 2, icon: Users },
  { id: 2, label: 'Documents', count: 6, icon: FileText },
  { id: 3, label: 'Quotation', count: 4, icon: Quote },
  { id: 4, label: 'Acceptance', count: 1, icon: BadgeCheck },
  { id: 5, label: 'Issuance', count: 0, icon: ShieldCheck },
  { id: 6, label: 'Billing', count: 4, icon: CreditCard },
  { id: 7, label: 'Claims', count: 8, icon: History },
];

export const INITIAL_TABLE_DATA: TableRowData[] = [
  { id: '175934', date: '14 mins ago', modified: '6 mins ago', name: 'Saud Ismail', source: 'Website Enquiry "Quick Enquiry Form - Health Insurance"', responsible: 'Quality Manager', phone: '+971 52 411 8600', stage: 'Sales Qualified Leads', progress: 100 },
  { id: '175932', date: '14 mins ago', modified: '6 mins ago', name: 'Peter', source: 'Website Enquiry "Quick Enquiry Form - Health Insurance"', responsible: 'Quality Manager', phone: '+971 52 411 8648', stage: 'Assigned', progress: 20 },
  { id: '175931', date: '20 mins ago', modified: '10 mins ago', name: 'Ahmed Khalil', source: 'Direct Callback Request - Car Insurance', responsible: 'Sales Agent', phone: '+971 50 123 4567', stage: 'Contacted', progress: 60 },
  { id: '175930', date: '25 mins ago', modified: '12 mins ago', name: 'Sarah Jane', source: 'Facebook Lead - Life Insurance', responsible: 'Quality Manager', phone: '+971 55 987 6543', stage: 'Assigned', progress: 20 },
  { id: '175929', date: '1 hour ago', modified: '15 mins ago', name: 'Linda Chen', source: 'Website Enquiry "Full Form"', responsible: 'Quality Manager', phone: '+971 58 444 5566', stage: 'Sales Qualified Leads', progress: 100 },
  { id: '175928', date: '2 hours ago', modified: '20 mins ago', name: 'Rahul Sharma', source: 'Comparison Engine - Health Quote', responsible: 'Underwriter', phone: '+971 54 333 2211', stage: 'Qualified', progress: 80 },
  { id: '175927', date: '3 hours ago', modified: '30 mins ago', name: 'Mohammed Ali', source: 'Direct Callback Request - Car Insurance', responsible: 'Sales Agent', phone: '+971 50 123 4567', stage: 'Contacted', progress: 60 },
  { id: '175926', date: 'Yesterday', modified: '1 hour ago', name: 'Jessica Koo', source: 'Google Ads - Motor Promo', responsible: 'Quality Manager', phone: '+971 56 777 8899', stage: 'Contacted', progress: 50 },
];

export const WORKFLOW_HISTORY: WorkflowHistoryItem[] = [
  { status: 'Lead Created', user: 'Joy Abraham', date: '8th Feb, 2026; 18:15:25', active: false },
  { status: 'Assigned', user: 'Joy Abraham', date: '9th Feb, 2026; 12:15:25', active: false },
  { status: 'Non-Contactable-1', user: 'Joy Abraham', date: '10th Feb, 2026; 14:21:34', active: false },
  { status: 'Non-Contactable-1', user: 'Joy Abraham', date: '15th Feb, 2026; 14:21:34', active: false },
  { status: 'Contactable', user: 'Joy Abraham', date: '25th Feb, 2026; 13:51:12', active: true },
  { status: 'Requirement Gathering', user: 'Joy Abraham', date: '10th Mar, 2026; 10:31:00', active: false },
  { status: 'Sales Qualified Leads', user: 'Joy Abraham', date: 'Yesterday', active: false },
];
