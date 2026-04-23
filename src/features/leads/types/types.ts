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
// Backend: `Lead.INSURANCE_TYPE` in `promise_backend/leads/models.py`
export type InsuranceType =
  | "car_insurance_new"
  | "car_insance_renewal"
  | "fleet_new"
  | "fleet_renewal";
// Backend: `Lead.SUB_TYPE_CHOICES` in `promise_backend/leads/models.py`
export type SubType =
  | "comprehensive_agency"
  | "comprehensive_non_agency"
  | "third_party";
// Backend: `Lead.SOURCE_CHOICES` in `promise_backend/leads/models.py`
export type LeadSource = "lead_source" | "website" | "referral";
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
  insurance_type?: InsuranceType;
  sub_type?: SubType;
  source?: LeadSource;
  pep: PepStatus;
  responsible: string;
  stage: Stage;
  is_favorite?: boolean;
  created_at: string;
  modified_at: string;
}

export type CreateLeadDto = Omit<Lead, "id" | "created_at" | "modified_at">;
export type UpdateLeadDto = Partial<CreateLeadDto>;
