import type { FieldError } from "react-hook-form";
import type { dealsSchema } from "../validation/validation";
import * as z from "zod";

export type DealsBoardLead = {
  id: number | null;
  name: string;
  email: string;
  status: string;
  mobile_number: string;
  updated_at: string;
  product_type?: string | null;
};

export type DealsBoardDeal = {
  deal_id: number;
  lead: DealsBoardLead | null;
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
  responsibleName: string;
  source: string;
  status: string;
}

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
