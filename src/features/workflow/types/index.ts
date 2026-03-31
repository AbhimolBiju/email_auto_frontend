import type { ElementType } from 'react';

export interface DocumentTask {
  id: string;
  leadId: string;
  firstName: string;
  documentType: string;
  product: string;
  uploadDate: string;
  confidence: number;
  status: 'verified' | 'low-confidence' | 'pending' | 'rejected';
}

export interface StatCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  colorClass: string;
}

export interface StatData {
  id: string;
  title: string;
  value: string;
  trend: number;
  label: string;
  icon: React.ElementType;
}




export interface WorkflowStepProps {
  /** The sequence number displayed in the top-left circle (e.g., 1, 2, 3) */
  id: number | string;
  
  /** A Lucide icon component (passed as a reference, not an element) */
  icon: ElementType;
  
  /** The title of the stage (e.g., "Leads", "Documents") */
  label: string;
  
  /** The numerical value of tasks currently in this stage */
  count: number;
  
  /** Boolean to apply the indigo highlight/border when selected */
  isActive: boolean;
}




export interface SummaryCardProps {
  /** The Lucide icon component to display */
  icon: ElementType;
  
  /** The descriptive text for the metric (e.g., "Total Tasks") */
  label: string;
  
  /** The numerical or string value to display as the main metric */
  value: number | string;
  
  /** * Object containing Tailwind classes for dynamic styling 
   * Example: { bg: "bg-[#f0f2ff]", text: "text-[#6366f1]" }
   */
  colorClass: {
    bg: string;
    text: string;
  };
}



export interface FilterSelectProps {
  /** The label text displayed above the select input */
  label: string;
  
  /** Array of string options for the dropdown */
  options: string[];
  
  /** CSS width value (e.g., '160px', '109px') */
  width: string;
  
  /** Optional specific right padding to handle text alignment or icons */
  paddingRight?: string;
}

export interface WorkflowStage {
  id: number;
  label: string;
  count: number;
  icon: React.ElementType;
}
// export interface workflowsProps{

// }
export interface WorkFlowSidebarProps{
  isopen:boolean;
  onClose:()=>void;
  LeadName:string;
}

export interface LeadRecord{
  id: string;
  firstName: string;
  startDate: string;
  modified: string;
  phone: string;
  responsible: string;

  // ❗ Missing in your TableRowData
  progress: number;
  sourceUrl: string;
  stageIndex: number;
  stage: string;

}


// export interface StatData {
//   id: string;
//   title: string;
//   value: string;
//   trend: number;
//   label: string;
//   icon: React.ElementType;
// }

// export interface Invoice {
//   id: string;
//   policyNumber: string;
//   customerName: string;
//   premium: string;
//   issueDate: string;
//   dueDate: string;
//   status: 'Paid' | 'Pending' | 'Overdue';
// }

// export interface StatCard {
//   title: string;
//   value: string;
//   icon: ElementType;
//   type: string;
// }