export interface DataRowProps {
  label: string;
  value: string;
  highlight?: boolean;
  fullWidth?: boolean;
}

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

export type Stage =
  | "new_lead"
  | "assigned"
  | "non_contactable_1"
  | "non_contactable_2"
  | "non_contactable_3"
  | "contactable"
  | "requirement_gathering"
  | "sales_qualified_lead";
// Backend: `Lead.PRODUCT_TYPE_CHOICES` in `promise_backend/leads/models.py`
export type ProductType = "general" | "motor" | "medical";
// Backend: `Lead.PREFERRED_CONTACT_METHODS` in `promise_backend/leads/models.py`
export type DeliveryChannel = "whatsapp" | "email" | "call";
export type PepStatus = "yes" | "no" | "pending";

export interface Lead {
  id: string;
  name: string;
  address: string;
  occupation: string;
  mobile: string;
  email: string;
  product_type: ProductType;
  delivery_channel: DeliveryChannel;
  pep: PepStatus;
  responsible: string;
  stage: Stage;
  created_at: string;
  modified_at: string;
}

export type CreateLeadDto = Omit<Lead, "id" | "created_at" | "modified_at">;
export type UpdateLeadDto = Partial<CreateLeadDto>;
