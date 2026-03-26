export interface StatData {
  id: string;
  title: string;
  value: string;
  trend: number;
  label: string;
  icon: React.ElementType;
}
export interface LeadRecord {
  id: string;
  startDate: string;
  modified: string;
  firstName: string;
  leadSource: string;
  sourceUrl: string;
  responsible: string;
  phone: string;
  stage: string;
  progress: number;
}