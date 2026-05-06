import axios from "axios";
import {
  createContext,
  useCallback,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import type { UserAction, UserContextType, UserState } from "../types/types";
import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope } from "@/lib/apiEnvelope";
import z from "zod";

export const initialState: UserState = {
  isModalOpen: true,
  lastActionStatus: "idle",
};

export const UserContext = createContext<UserContextType | null>(null);

export const userReducer = (
  state: UserState,
  action: UserAction,
): UserState => {
  switch (action.type) {
    case "toggleModal":
      return { ...state, isModalOpen: !state.isModalOpen };
    case "setLastActionStatus":
      return { ...state, lastActionStatus: action.payload };
    default:
      return state;
  }
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(userReducer, initialState);
  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
};

export type UserCreatePayload = {
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  gender?: string;
  role: string;
};

export interface MutationOptions {
  onSuccess: (data: UserCreatePayload) => void;
}

export const useAddUserMutation = () => {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = useCallback(
    async (data: UserCreatePayload, options: MutationOptions) => {
      setIsPending(true);
      setError(null);
      try {
        const { data: responseData } = await apiClient.post<ApiEnvelope<null>>(
          "/api/users/create/",
          data,
        );

        if (!responseData.success) {
          const backendError = responseData?.errors
            ? JSON.stringify(responseData.errors)
            : responseData.message || "Failed to create user.";
          throw new Error(backendError);
        }

        options.onSuccess(data);
      } catch (err) {
        let errorToThrow: Error;

        if (axios.isAxiosError(err) && err.response?.data) {
          const responseData = err.response.data as Record<string, unknown>;
          if (responseData.errors) {
            errorToThrow = new Error(JSON.stringify(responseData.errors));
          } else if (responseData.message) {
            errorToThrow = new Error(String(responseData.message));
          } else {
            errorToThrow = new Error(err.message);
          }
        } else {
          errorToThrow =
            err instanceof Error ? err : new Error("Unknown error occurred");
        }

        setError(errorToThrow);
        throw errorToThrow;
      } finally {
        setIsPending(false);
      }
    },
    [],
  );

  return { mutate, isPending, error };
};

export type User = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  gender: string;
  role: string;
};

export type UserRoleUpdatePayload = {
  userId: number;
  role: string;
};

export const useGetUsersMutation = () => {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = useCallback(async (onSuccess: (data: User[]) => void) => {
    setIsPending(true);
    setError(null);
    try {
      const { data } = await apiClient.get<User[]>("/api/users/list/");
      onSuccess(data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error("Unknown error occurred"),
      );
      throw err;
    } finally {
      setIsPending(false);
    }
  }, []);

  return { mutate, isPending, error };
};

export const useUpdateUserRoleMutation = () => {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = useCallback(
    async (payload: UserRoleUpdatePayload) => {
      setIsPending(true);
      setError(null);

      try {
        await apiClient.patch(`/api/users/update-role/${payload.userId}/`, {
          role: payload.role,
        });
      } catch (err) {
        let errorToThrow: Error;
        if (axios.isAxiosError(err) && err.response?.data) {
          const responseData = err.response.data as Record<string, unknown>;
          if (responseData.errors) {
            errorToThrow = new Error(JSON.stringify(responseData.errors));
          } else if (responseData.message) {
            errorToThrow = new Error(String(responseData.message));
          } else {
            errorToThrow = new Error(err.message);
          }
        } else {
          errorToThrow = err instanceof Error ? err : new Error("Unknown error occurred");
        }

        setError(errorToThrow);
        throw errorToThrow;
      } finally {
        setIsPending(false);
      }
    },
    [],
  );

  return { mutate, isPending, error };
};

export const userFormSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  role: z.string().min(1, "Please select a role"),
  mobile: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Invalid mobile number format"),
  email: z.string().email("Invalid email address"),
  gender: z.string().min(1, "Please select gender"),
  modifiedOn: z.string().min(1, "Modification date is required"),
});

export type UserFormValues = z.infer<typeof userFormSchema>;
