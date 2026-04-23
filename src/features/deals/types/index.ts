import type { FieldError } from "react-hook-form";
import type { dealsSchema } from "../validation/validation";
import * as z from "zod";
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
  modifiedDate?: string;
  email?: string;
  phone?: string;
  count?: number;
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