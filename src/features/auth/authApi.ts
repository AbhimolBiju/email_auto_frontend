import { rawClient, refreshAccessToken } from "@/lib/apiClient";
import { broadcastAuth, getAccessToken, setAccessToken } from "@/lib/authToken";

export interface LoginResponse {
  message: string;
  access: string;
  user: {
    id: number;
    email: string | null;
    username: string;
  };
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const { data } = await rawClient.post<LoginResponse>("/api/login/", {
    email,
    password,
  });
  setAccessToken(data.access);
  broadcastAuth({ type: "login" });
  return data;
}

/**
 * Clears HttpOnly refresh cookie on the server and memory on the client.
 */
export async function logout(): Promise<void> {
  try {
    await rawClient.post("/api/logout/");
  } finally {
    setAccessToken(null);
    broadcastAuth({ type: "logout" });
  }
}

/** Single in-flight restore so React Strict Mode + rotation does not double-refresh. */
let restorePromise: Promise<boolean> | null = null;

/**
 * If a valid refresh cookie exists, obtain a new access token (e.g. after F5).
 */
export async function tryRestoreSession(): Promise<boolean> {
  if (getAccessToken()) {
    return true;
  }
  if (restorePromise) {
    return restorePromise;
  }
  restorePromise = (async () => {
    const token = await refreshAccessToken();
    if (token) {
      setAccessToken(token);
      return true;
    }
    return false;
  })().finally(() => {
    restorePromise = null;
  });
  return restorePromise;
}
