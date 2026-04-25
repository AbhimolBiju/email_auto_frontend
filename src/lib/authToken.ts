/**
 * Access JWT: kept in memory + sessionStorage so it survives full page reload
 * (same tab). HttpOnly refresh cookie still renews the session. Logout clears both.
 *
 * sessionStorage is slightly more exposed to XSS than memory-only; for stricter
 * threat models you can remove persistence and rely only on refresh cookie.
 */

const AUTH_CHANNEL = "promise-auth";
const ACCESS_STORAGE_KEY = "promise_access_token";

export type AuthBroadcastMessage = { type: "login" } | { type: "logout" };

function readStoredAccess(): string | null {
  try {
    return sessionStorage.getItem(ACCESS_STORAGE_KEY);
  } catch {
    return null;
  }
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(
      normalized.length + ((4 - (normalized.length % 4)) % 4),
      "=",
    );
    const json = atob(padded);
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function isTokenExpired(token: string): boolean {
  const payload = decodeJwtPayload(token);
  const exp = payload?.exp;
  if (typeof exp !== "number") {
    return false;
  }

  return exp * 1000 <= Date.now();
}

let accessToken: string | null = readStoredAccess();

export function getAccessToken(): string | null {
  if (accessToken && isTokenExpired(accessToken)) {
    setAccessToken(null);
    return null;
  }
  return accessToken;
}

export function setAccessToken(token: string | null): void {
  accessToken = token;
  try {
    if (token) {
      sessionStorage.setItem(ACCESS_STORAGE_KEY, token);
    } else {
      sessionStorage.removeItem(ACCESS_STORAGE_KEY);
    }
  } catch {
    /* private / disabled storage */
  }
}

export function broadcastAuth(message: AuthBroadcastMessage): void {
  if (typeof BroadcastChannel === "undefined") return;
  const ch = new BroadcastChannel(AUTH_CHANNEL);
  ch.postMessage(message);
  ch.close();
}

export function subscribeAuth(
  handler: (message: AuthBroadcastMessage) => void,
): () => void {
  if (typeof BroadcastChannel === "undefined") {
    return () => undefined;
  }
  const ch = new BroadcastChannel(AUTH_CHANNEL);
  ch.onmessage = (event: MessageEvent<AuthBroadcastMessage>) => {
    handler(event.data);
  };
  return () => ch.close();
}
