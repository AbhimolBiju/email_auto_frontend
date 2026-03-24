export interface Lead {
    id: number;
    firstName: string;
    phone: string;
    stage: string;
    stageColor: string;
    progress: number
}
export interface LeadRowProps{lead:Lead;selected:boolean;onToggle: ()=> void;}

export interface LeadTableProps {
  lead: Lead;
  selected: boolean;
  onToggle: () => void;
}
export interface LeadTableProps{leads:Lead[]}


export interface MetricCardProps{
    label:string;
    value:string|number;
    change:string|number;
    up: boolean;
}
export interface MetricCardProps{}

export interface StageBarProps{
    stage: string;
    color:string;
    progress:number; 
}
export interface StageBarProps{}

