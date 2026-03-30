export interface StatData {
  id: string;
  title: string;
  value: string;
  trend: number;
  label: string;
  icon: React.ElementType;
}

export interface LeadRecord {
  progress: any;
  id: string;
  startDate: string;
  modified: string;
  firstName: string;
  leadSource: string;
  sourceUrl: string;
  responsible: string;
  phone: string;
  stage: string;
  stageIndex: number; // 0 to 7 based on the 8-stage progress image
}