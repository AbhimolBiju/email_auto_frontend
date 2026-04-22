import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAccessToken,
  setAccessToken,
  subscribeAuth,
} from "@/lib/authToken";
import { tryRestoreSession } from "@/features/auth/authApi";
import { AuthReadyProvider } from "@/features/auth/authReadyContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    return subscribeAuth((msg) => {
      if (msg.type === "logout") {
        setAccessToken(null);
        if (!window.location.pathname.startsWith("/login")) {
          navigate("/login", { replace: true });
        }
      }
      if (msg.type === "login") {
        void tryRestoreSession();
      }
    });
  }, [navigate]);

  useEffect(() => {
    void (async () => {
      if (!getAccessToken()) {
        await tryRestoreSession();
      }
      setAuthReady(true);
      if (getAccessToken() && window.location.pathname === "/login") {
        navigate("/", { replace: true });
      }
    })();
  }, [navigate]);

  return (
    <AuthReadyProvider ready={authReady}>{children}</AuthReadyProvider>
  );
}
