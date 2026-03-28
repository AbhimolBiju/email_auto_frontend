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
    {
      id: '175934', startDate: '14 mins ago', modified: '6 mins ago', firstName: 'Saud Ismail', leadSource: 'Website Enquiry "Quick Enquiry Form"', sourceUrl: 'www.insurancehub.ae', responsible: 'Quality Manager', phone: '+971 52 411 8600', stage: 'Sales Qualified Leads', stageIndex: 6,
      progress: undefined
    },
    {
      id: '175935', startDate: '22 mins ago', modified: '10 mins ago', firstName: 'Ahmed Raza', leadSource: 'Google Ads - Life Insurance', sourceUrl: 'google.com', responsible: 'Sales Agent', phone: '+971 50 123 4567', stage: 'Initial Contact', stageIndex: 1,
      progress: undefined
    },
    {
      id: '175936', startDate: '1 hour ago', modified: '15 mins ago', firstName: 'Fatima Zahra', leadSource: 'Facebook Lead Gen', sourceUrl: 'facebook.com', responsible: 'Quality Manager', phone: '+971 55 987 6543', stage: 'Proposal Sent', stageIndex: 4,
      progress: undefined
    },
    {
      id: '175937', startDate: '2 hours ago', modified: '45 mins ago', firstName: 'Omar Farooq', leadSource: 'Direct Traffic', sourceUrl: 'insurancehub.ae', responsible: 'Sales Supervisor', phone: '+971 54 321 0987', stage: 'Negotiation', stageIndex: 7,
      progress: undefined
    },
    {
      id: '175938', startDate: '3 hours ago', modified: '1 hour ago', firstName: 'Maryam Khan', leadSource: 'Referral - Corporate', sourceUrl: 'referral-link.ae', responsible: 'Account Manager', phone: '+971 52 654 3210', stage: 'Underwriting', stageIndex: 5,
      progress: undefined
    },
    {
      id: '175939', startDate: '5 hours ago', modified: '2 hours ago', firstName: 'Zaid Al-Sayed', leadSource: 'LinkedIn Outreach', sourceUrl: 'linkedin.com', responsible: 'Business Dev', phone: '+971 56 111 2233', stage: 'Qualified Leads', stageIndex: 3,
      progress: undefined
    },
    {
      id: '175940', startDate: '6 hours ago', modified: '3 hours ago', firstName: 'Hassan Ali', leadSource: 'Instagram Ads', sourceUrl: 'instagram.com', responsible: 'Sales Agent', phone: '+971 50 999 8877', stage: 'Initial Contact', stageIndex: 0,
      progress: undefined
    },
    {
      id: '175941', startDate: '8 hours ago', modified: '4 hours ago', firstName: 'Laila Mahmoud', leadSource: 'TikTok Marketing', sourceUrl: 'tiktok.com', responsible: 'Marketing Lead', phone: '+971 52 888 7766', stage: 'New Lead', stageIndex: 0,
      progress: undefined
    },
    {
      id: '175942', startDate: '1 day ago', modified: '5 hours ago', firstName: 'Yousef Ahmed', leadSource: 'Email Newsletter', sourceUrl: 'mailchimp.com', responsible: 'Quality Manager', phone: '+971 55 777 6655', stage: 'Nurturing', stageIndex: 2,
      progress: undefined
    },
  ], []);

  return { stats, leads };
};