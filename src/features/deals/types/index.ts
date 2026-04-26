import type { FieldError } from "react-hook-form";
import type { dealsSchema } from "../validation/validation";
import * as z from "zod";

export type DealsBoardLead = {
  id: number | null;
  name: string;
  email: string;
  status: string;
  mobile_number: string;
  phone_number?: string;
  updated_at: string;
  product_type?: string | null;
  responsible?: {
    id: number;
    name: string;
    email: string;
  } | null;
};

export type DealsBoardDeal = {
  deal_id: number;
  product_type?: string | null;
  lead: DealsBoardLead | null;
  lead_details?: DealsBoardLead | null;
};

export type DealsBoardStage = {
  stage_id: number;
  label: string;
  deal_count: number;
  deals: DealsBoardDeal[];
};

export interface DealDetail {
  dealId: number | null;
  leadId: number | null;
  leadName: string;
  email: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
  stageLabel: string;
  productType: string;
  deliveryChannel: string;
  responsibleName: string;
  source: string;
  status: string;
  detailFields: Record<string, unknown>;
  documents: DealDocumentSummary[];
}

export interface DealDocumentSummary {
  id: number;
  document_type: string;
  file: string | null;
  file_name: string;
  uploaded_at: string;
  ocr_status?: string | null;
  ocr_data?: Record<string, unknown> | null;
}

export interface DealEditDetail {
  id: number;
  lead: {
    id: number;
    name: string;
    email: string;
    mobile_number: string;
    phone_number: string;
    product_type: string;
    delivery_channel: string;
    status: string;
    stage: string;
    responsible: string;
    created_at: string;
    updated_at: string;
  } | null;
  documents: DealDocumentSummary[];
  stage_label: string;
  nationality: string | null;
  emirates_id: string | null;
  id_expiry_dt: string | null;
  date_of_birth: string | null;
  gender: string | null;
  emirate: string | null;
  license_no: string | null;
  license_from_dt: string | null;
  license_to_dt: string | null;
  chassis_number: string | null;
  reg_number: string | null;
  reg_dt: string | null;
  plate_code: string | null;
  plate_source: string | null;
  tcf_number: string | null;
  ncd_years: number | string | null;
  traffic_tran_type: string | null;
  is_veh_brand_new: boolean;
  agency_repair: boolean;
  model_year: number | string | null;
  make_id: string | null;
  model_id: string | null;
  trim_id: string | null;
  body_type_id: string | null;
  engine_capacity_id: string | null;
  transmission_id: string | null;
  is_gcc_spec: boolean;
  mileage: number | string | null;
  valuation_date: string | null;
  stage_id: number;
  additional_field: string | null;
  insurance_type: string | null;
  sub_type: string | null;
  created_at: string;
  updated_at: string;
}

export type DealSavePayload = {
  name: string;
  email: string;
  mobile_number?: string;
  phone_number?: string;
  nationality: string;
  emirates_id: string;
  id_expiry_dt: string;
  date_of_birth: string;
  gender: string;
  emirate?: string;
  license_no: string;
  license_from_dt: string;
  license_to_dt: string;
  chassis_number: string;
  reg_number: string;
  reg_dt: string;
  plate_code: string;
  plate_source: string;
  tcf_number: string;
  ncd_years: string;
  traffic_tran_type: string;
  is_veh_brand_new: boolean;
  agency_repair: boolean;
  model_year: string;
  make_id: string;
  model_id: string;
  trim_id: string;
  body_type_id: string;
  engine_capacity_id: string;
  transmission_id: string;
  is_gcc_spec: boolean;
  mileage: string;
  valuation_date: string;
  document_ids: number[];
};

export interface DealsProgressPreview {
  dealId: number | null;
  leadId: number | null;
  leadName: string;
  email: string;
  phone: string;
  updatedAt: string;
  stageLabel: string;
  productType?: string;
  source?: string;
  status?: string;
  responsibleName?: string;
}

export interface DealsProgressViewModel {
  dealId: number | null;
  leadId: number | null;
  leadName: string;
  email: string;
  phone: string;
  productType: string;
  deliveryChannel: string;
  stageLabel: string;
  source: string;
  status: string;
  responsibleName: string;
  createdAt: string;
  updatedAt: string;
  detailFields: Record<string, unknown>;
  documents: DealDocumentSummary[];
}

export type Card = {
  id: number;
  title: string;
  description: string;
  category?: string;
  value: string; // The large number below the title
  colorClass: string; // Tailwind class for the header color
  status?: string;
  responsiblePerson?: {
    name: string;
    avatar?: string;
  };
  source?: string;
  sourceUrl?: string;
  modifiedDate?: string;
  email?: string;
  phone?: string;
  count?: number;
  dealId?: number | null;
  leadId?: number | null;
  productType?: string;
  stageLabel?: string;
  items?: Card[];
};

export type DealCardProps = {
  card: Card;
  onEdit: (card: Card) => void;
  onDelete: (id: number) => void;
  isEditing: boolean;
  editData: Card | null;
  onSave: () => void;
  onCancel: () => void;
  onEditDataChange: (field: string, value: string) => void;
};


export type DealsFormData = z.infer<typeof dealsSchema>;

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export interface FormFieldProps {
  label: string;
  error?: FieldError;
  children: React.ReactNode;
  className?: string;
}

export interface UploadedFilesState {
  driving_license_front: File | null;
  driving_license_back: File | null;
  emirates_id_front: File | null;
  emirates_id_back: File | null;
  mulkiya_id_front: File | null;
  mulkiya_id_back: File | null;
}

export type UploadedDocumentIdsState = Partial<
  Record<keyof UploadedFilesState, number>
>;
