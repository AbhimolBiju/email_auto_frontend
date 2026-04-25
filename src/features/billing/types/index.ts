import type { FieldError, RefCallBack } from "react-hook-form";
import type { Option } from "../components/Select";

export interface Invoice {
  id: string;
  policyNumber: string;
  customerName: string;
  premium: string;
  issueDate: string;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface ReconciliationItem {
  id: string;
  policyNumber: string;
  customerName: string;
  billedAmount: string;
  insurerAmount: string;
  difference: string;
  diffType: 'Match' | 'Mismatch';
  dueDate: string;
  status: 'Matched' | 'Mismatch' | 'Partial Match';
}

export interface StatData {
  title: string;
  value: string;
  type: 'revenue' | 'paid' | 'pending' | 'overdue';
}
export interface FormFieldProps {
  label: string;
  error?: FieldError;
  children: React.ReactNode;
  className?: string;
}
export interface MyInputProps {
  // your props here, e.g.
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export interface SelectProps {
  options: Option[];
  error?: FieldError | undefined;
  // These come from {...field} or register()
  onChange: (...event: any[]) => void;
  onBlur: () => void;
  value: string;
  name: string;
  ref?: RefCallBack;
  disabled?: boolean;
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: any;   // or better: import { FieldError } from 'react-hook-form';
}
