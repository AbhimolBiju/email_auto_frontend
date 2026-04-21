import { Navigate, Outlet, useLocation } from "react-router-dom";
import GlobalLoader from "@/pages/GlobalLoader";
import { getAccessToken } from "@/lib/authToken";
import { useAuthReady } from "@/features/auth/authReadyContext";

/**
 * After bootstrap, send unauthenticated users to login (API calls use Bearer token).
 */
export default function ProtectedRoute() {
  const ready = useAuthReady();
  const location = useLocation();

  if (!ready) {
    return <GlobalLoader />;
  }

  if (!getAccessToken()) {
    return (
      <Navigate to="/login" replace state={{ from: location.pathname }} />
    );
  }

  return <Outlet />;
}
