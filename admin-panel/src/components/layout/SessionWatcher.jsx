import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { getToken } from "../../api/client";
import { getTokenExpiryMs } from "../../utils/jwt";

/** Watches the JWT expiry and logs the user out automatically when it lapses,
 * with a heads-up toast a minute beforehand. */
export default function SessionWatcher() {
  const { logout, isAuthenticated } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) return;
    const token = getToken();
    if (!token) return;
    const expiryMs = getTokenExpiryMs(token);
    if (!expiryMs) return;

    const msUntilExpiry = expiryMs - Date.now();
    if (msUntilExpiry <= 0) {
      logout({ skipServerCall: true }).then(() => navigate("/login"));
      return;
    }

    const warnTimer = setTimeout(() => {
      toast.info("Your session expires in a minute. Save any changes.");
    }, Math.max(msUntilExpiry - 60_000, 0));

    const logoutTimer = setTimeout(async () => {
      await logout({ skipServerCall: true });
      toast.error("Your session expired. Please sign in again.");
      navigate("/login");
    }, msUntilExpiry);

    return () => {
      clearTimeout(warnTimer);
      clearTimeout(logoutTimer);
    };
  }, [isAuthenticated, logout, navigate, toast]);

  return null;
}
