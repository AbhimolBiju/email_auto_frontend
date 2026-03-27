import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  UserCheck, 
  Clock, 
   
  FileText,
  Briefcase
} from 'lucide-react';
import { useMemo } from "react";
import type { LeadRecord, StatData } from "../types/types";

export const useLeadData = () => {
  const stats = useMemo((): StatData[] => [
    { id: '1', title: 'Revenue', value: 'AED 3.2k', trend: 9, label: 'vs last week', icon: DollarSign },
    { id: '2', title: 'Total Leads', value: '3.2k', trend: 12, label: 'vs last week', icon: Users },
    { id: '3', title: 'Qualified Leads', value: '1.2k', trend: 18, label: 'vs last week', icon: UserCheck },
    { id: '4', title: 'Pending Deals', value: '845', trend: -8, label: 'vs last week', icon: Clock },
    { id: '5', title: 'Total Deals', value: '12.5k', trend: 10, label: 'vs last week', icon: Briefcase },
    { id: '6', title: 'Policies Issued', value: '24k', trend: 10, label: 'vs last week', icon: FileText },
  ], []);

  const leads = useMemo((): LeadRecord[] => [
    { id: '175934', startDate: '14 mins ago', modified: '6 mins ago', firstName: 'Saud Ismail', leadSource: 'Website Enquiry "Quick Enquiry Form - Health Insurance"', sourceUrl: 'www.insurancehub.ae', responsible: 'Quality Manager', phone: '+971 52 411 8600', stage: 'Sales Qualified Leads', progress: 80 },
    { id: '175935', startDate: '22 mins ago', modified: '10 mins ago', firstName: 'Ahmed Raza', leadSource: 'Google Ads - Life Insurance Campaign', sourceUrl: 'google.com', responsible: 'Sales Agent', phone: '+971 50 123 4567', stage: 'Initial Contact', progress: 20 },
    { id: '175936', startDate: '1 hour ago', modified: '15 mins ago', firstName: 'Fatima Zahra', leadSource: 'Facebook Lead Gen - Car Insurance', sourceUrl: 'facebook.com', responsible: 'Quality Manager', phone: '+971 55 987 6543', stage: 'Proposal Sent', progress: 60 },
    { id: '175937', startDate: '2 hours ago', modified: '45 mins ago', firstName: 'Omar Farooq', leadSource: 'Direct Traffic - Home Insurance', sourceUrl: 'www.insurancehub.ae', responsible: 'Sales Supervisor', phone: '+971 54 321 0987', stage: 'Negotiation', progress: 90 },
    { id: '175938', startDate: '3 hours ago', modified: '1 hour ago', firstName: 'Maryam Khan', leadSource: 'Referral - Corporate Group Health', sourceUrl: 'referral-link.ae', responsible: 'Account Manager', phone: '+971 52 654 3210', stage: 'Underwriting', progress: 75 },
    { id: '175939', startDate: '5 hours ago', modified: '2 hours ago', firstName: 'Zaid Al-Sayed', leadSource: 'LinkedIn Outreach', sourceUrl: 'linkedin.com', responsible: 'Business Dev', phone: '+971 56 111 2233', stage: 'Qualified Leads', progress: 40 },
    { id: '175940', startDate: '6 hours ago', modified: '3 hours ago', firstName: 'Hamad Rashid', leadSource: 'Instagram Ads', sourceUrl: 'instagram.com', responsible: 'Sales Agent', phone: '+971 50 222 3344', stage: 'Contacted', progress: 30 },
    { id: '175941', startDate: '7 hours ago', modified: '4 hours ago', firstName: 'Laila Hassan', leadSource: 'Partner Portal', sourceUrl: 'partner-hub.com', responsible: 'Channel Manager', phone: '+971 55 444 5566', stage: 'Documentation', progress: 50 },
    { id: '175942', startDate: '8 hours ago', modified: '5 hours ago', firstName: 'Khalid Jassim', leadSource: 'Direct Email', sourceUrl: 'outlook.com', responsible: 'Quality Manager', phone: '+971 52 777 8899', stage: 'Sales Qualified Leads', progress: 85 },
    { id: '175943', startDate: '1 day ago', modified: '12 hours ago', firstName: 'Noora Ali', leadSource: 'TikTok Campaign', sourceUrl: 'tiktok.com', responsible: 'Creative Lead', phone: '+971 54 999 0011', stage: 'Initial Inquiry', progress: 10 },
    { id: '175944', startDate: '1 day ago', modified: '18 hours ago', firstName: 'Sultan Ahmed', leadSource: 'Bing Search', sourceUrl: 'bing.com', responsible: 'Sales Agent', phone: '+971 56 333 4455', stage: 'Proposal sent', progress: 65 },
    { id: '175945', startDate: '2 days ago', modified: '1 day ago', firstName: 'Hessa Mohammed', leadSource: 'Radio Ad Call-in', sourceUrl: 'direct-phone', responsible: 'Supervisor', phone: '+971 50 666 7788', stage: 'Won', progress: 100 },
    { id: '175946', startDate: '3 days ago', modified: '1 day ago', firstName: 'John Doe', leadSource: 'Internal Search', sourceUrl: 'system.ae', responsible: 'Sales Executive', phone: '+971 50 111 2233', stage: 'New', progress: 5 },
  ], []);

  return { stats, leads };
};