import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import {
  broadcastAuth,
  getAccessToken,
  setAccessToken,
} from "@/lib/authToken";
import type { ApiEnvelope } from "@/lib/apiEnvelope";

/** Backend origin (no trailing slash). */
export const API_BASE =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

/**
 * Axios instance without auth interceptors — used for login / refresh / logout
 * so we never recurse through the 401 handler.
 */
export const rawClient = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

let refreshPromise: Promise<string | null> | null = null;

export async function refreshAccessToken(): Promise<string | null> {
  try {
    const { data } = await rawClient.post<ApiEnvelope<{ access: string }>>(
      "/api/auth/token/refresh/",
    );
    if (!data.success) return null;
    return data.data.access;
  } catch {
    return null;
  }
}

export const apiClient = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (!original || error.response?.status !== 401 || original._retry) {
      return Promise.reject(error);
    }

    const url = original.url ?? "";
    if (url.includes("/api/auth/token/refresh/") || url.includes("/api/login/")) {
      return Promise.reject(error);
    }

    original._retry = true;

    if (!refreshPromise) {
      refreshPromise = refreshAccessToken().finally(() => {
        refreshPromise = null;
      });
    }

    const newAccess = await refreshPromise;
    if (!newAccess) {
      setAccessToken(null);
      broadcastAuth({ type: "logout" });
      return Promise.reject(error);
    }

    setAccessToken(newAccess);
    original.headers.Authorization = `Bearer ${newAccess}`;
    return apiClient(original);
  },
);
