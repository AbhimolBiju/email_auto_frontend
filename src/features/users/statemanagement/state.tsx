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
        console.log("Sending user create request with data:", data);

        const response = await apiClient.post("/api/users/create/", data);

        console.log("Response:", response.data);

        const responseData = response.data as Record<string, unknown>;

        // Check if response indicates success (either success flag or status code)
        if (responseData.success === false) {
          const backendError = responseData?.errors
            ? JSON.stringify(responseData.errors)
            : responseData.message || "Failed to create user.";
          throw new Error(backendError);
        }

        options.onSuccess(data);
      } catch (err) {
        let errorToThrow: Error;

        if (axios.isAxiosError(err)) {
          console.error("Axios error details:", {
            status: err.response?.status,
            statusText: err.response?.statusText,
            data: err.response?.data,
            message: err.message,
          });

          if (err.response?.data) {
            const responseData = err.response.data;

            // Check if response is HTML (Django error page)
            if (
              typeof responseData === "string" &&
              responseData.includes("<!DOCTYPE")
            ) {
              // Extract error message from HTML if possible
              const titleMatch = responseData.match(/<title>(.*?)<\/title>/);
              const errorTitle = titleMatch ? titleMatch[1] : "Server Error";

              // Try to extract exception message
              const exceptionMatch = responseData.match(/<h1[^>]*>(.*?)<\/h1>/);
              const exceptionMsg = exceptionMatch
                ? exceptionMatch[1].replace(/<[^>]*>/g, "").trim()
                : "";

              const message = exceptionMsg
                ? `${errorTitle}: ${exceptionMsg}`
                : errorTitle;

              errorToThrow = new Error(message);
            } else if (typeof responseData === "string") {
              // Plain text error response
              errorToThrow = new Error(responseData);
            } else if (
              typeof responseData === "object" &&
              responseData !== null
            ) {
              // JSON error response
              const errorObj = responseData as Record<string, unknown>;

              if (errorObj.errors) {
                errorToThrow = new Error(JSON.stringify(errorObj.errors));
              } else if (errorObj.message) {
                errorToThrow = new Error(String(errorObj.message));
              } else if (errorObj.detail) {
                errorToThrow = new Error(String(errorObj.detail));
              } else if (errorObj.error) {
                errorToThrow = new Error(String(errorObj.error));
              } else {
                errorToThrow = new Error(JSON.stringify(errorObj));
              }
            } else {
              errorToThrow = new Error("An unexpected error occurred");
            }
          } else if (err.response?.status === 500) {
            errorToThrow = new Error(
              "Server error: 500. This may indicate a duplicate user exists. Please check the user details.",
            );
          } else if (err.response?.status === 400) {
            errorToThrow = new Error(
              "Bad request: Please check that all required fields are filled correctly.",
            );
          } else {
            errorToThrow = new Error(
              `${err.response?.status || "Network"} Error: ${err.message}`,
            );
          }
        } else if (err instanceof Error) {
          console.error("Error:", err.message);
          errorToThrow = err;
        } else {
          console.error("Unknown error:", err);
          errorToThrow = new Error("Unknown error occurred");
        }

        console.error("Final error to throw:", errorToThrow.message);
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

  const mutate = useCallback(async (payload: UserRoleUpdatePayload) => {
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
        errorToThrow =
          err instanceof Error ? err : new Error("Unknown error occurred");
      }

      setError(errorToThrow);
      throw errorToThrow;
    } finally {
      setIsPending(false);
    }
  }, []);

  return { mutate, isPending, error };
};

export type UserUpdatePayload = {
  userId: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  gender?: string;
  role: string;
};

export const useUpdateUserMutation = () => {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = useCallback(
    async (data: UserUpdatePayload, options: MutationOptions) => {
      setIsPending(true);
      setError(null);
      try {
        const { userId, ...updateData } = data;
        console.log("Sending user update request with data:", updateData);

        const response = await apiClient.put(
          `/api/users/update/${userId}/`,
          updateData,
        );

        console.log("Update Response:", response.data);

        const responseData = response.data as Record<string, unknown>;

        // Check if response indicates success
        if (
          responseData.message &&
          responseData.message.includes("successfully")
        ) {
          options.onSuccess(data);
        } else if (responseData.success === false) {
          const backendError = responseData?.errors
            ? JSON.stringify(responseData.errors)
            : responseData.message || "Failed to update user.";
          throw new Error(backendError);
        } else {
          options.onSuccess(data);
        }
      } catch (err) {
        let errorToThrow: Error;

        if (axios.isAxiosError(err)) {
          console.error("Axios error details:", {
            status: err.response?.status,
            statusText: err.response?.statusText,
            data: err.response?.data,
            message: err.message,
          });

          if (err.response?.data) {
            const responseData = err.response.data;

            // Check if response is HTML (Django error page)
            if (
              typeof responseData === "string" &&
              responseData.includes("<!DOCTYPE")
            ) {
              const titleMatch = responseData.match(/<title>(.*?)<\/title>/);
              const errorTitle = titleMatch ? titleMatch[1] : "Server Error";

              const exceptionMatch = responseData.match(/<h1[^>]*>(.*?)<\/h1>/);
              const exceptionMsg = exceptionMatch
                ? exceptionMatch[1].replace(/<[^>]*>/g, "").trim()
                : "";

              const message = exceptionMsg
                ? `${errorTitle}: ${exceptionMsg}`
                : errorTitle;

              errorToThrow = new Error(message);
            } else if (typeof responseData === "string") {
              errorToThrow = new Error(responseData);
            } else if (
              typeof responseData === "object" &&
              responseData !== null
            ) {
              const errorObj = responseData as Record<string, unknown>;

              if (errorObj.errors) {
                errorToThrow = new Error(JSON.stringify(errorObj.errors));
              } else if (errorObj.message) {
                errorToThrow = new Error(String(errorObj.message));
              } else if (errorObj.detail) {
                errorToThrow = new Error(String(errorObj.detail));
              } else if (errorObj.error) {
                errorToThrow = new Error(String(errorObj.error));
              } else {
                errorToThrow = new Error(JSON.stringify(errorObj));
              }
            } else {
              errorToThrow = new Error("An unexpected error occurred");
            }
          } else if (err.response?.status === 500) {
            errorToThrow = new Error(
              "Server error: 500. This may indicate a duplicate user exists. Please check the user details.",
            );
          } else if (err.response?.status === 400) {
            errorToThrow = new Error(
              "Bad request: Please check that all required fields are filled correctly.",
            );
          } else {
            errorToThrow = new Error(
              `${err.response?.status || "Network"} Error: ${err.message}`,
            );
          }
        } else if (err instanceof Error) {
          console.error("Error:", err.message);
          errorToThrow = err;
        } else {
          console.error("Unknown error:", err);
          errorToThrow = new Error("Unknown error occurred");
        }

        console.error("Final error to throw:", errorToThrow.message);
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
