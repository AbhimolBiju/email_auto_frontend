import type { Dispatch } from "react";

export type ActionStatus = 'idle' | 'success' | 'error';

export interface UserState {
  isModalOpen: boolean;
  lastActionStatus: ActionStatus;
}

export type UserAction = 
  | { type: 'toggleModal' }
  | { type: 'setLastActionStatus'; payload: ActionStatus };

export interface UserContextType {
  state: UserState;
  dispatch: Dispatch<UserAction>;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  isLoading?: boolean;
}

export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: { message?: string };
}

export interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: { message?: string };
}