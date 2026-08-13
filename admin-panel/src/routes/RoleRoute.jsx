import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

/** Gate a route subtree to specific roles, e.g. <RoleRoute roles={["superAdmin"]} /> */
export default function RoleRoute({ roles }) {
  const { hasRole } = useAuth();
  if (!hasRole(...roles)) {
    return <Navigate to="/403" replace />;
  }
  return <Outlet />;
}
