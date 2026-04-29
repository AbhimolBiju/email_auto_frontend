import { createContext, useCallback, useReducer, useState, type ReactNode } from "react";
import type { UserAction, UserContextType, UserState } from "../types/types";
import z from "zod";

export const initialState: UserState = {
  isModalOpen: true,
  lastActionStatus: 'idle',
};

export const UserContext = createContext<UserContextType | null>(null);

export const userReducer = (state: UserState, action: UserAction): UserState => {
  switch (action.type) {
    case 'toggleModal':
      return { ...state, isModalOpen: !state.isModalOpen };
    case 'setLastActionStatus':
      return { ...state, lastActionStatus: action.payload };
    default:
      return state;
  }
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);
  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
};

export interface MutationOptions {
  onSuccess: (data: UserFormValues) => void;
}

export const useAddUserMutation = () => {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = useCallback(async (data: UserFormValues, options: MutationOptions) => {
    setIsPending(true);
    setError(null);
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1200));
      options.onSuccess(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error occurred'));
    } finally {
      setIsPending(false);
    }
  }, []);

  return { mutate, isPending, error };
};

export const userFormSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  role: z.string().min(1, "Please select a role"),
  mobile: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Invalid mobile number format"),
  email: z.string().email("Invalid email address"),
  gender: z.string().min(1, "Please select gender"),
  modifiedOn: z.string().min(1, "Modification date is required"),
});

export type UserFormValues = z.infer<typeof userFormSchema>;