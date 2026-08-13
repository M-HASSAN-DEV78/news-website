import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { authApi } from "../api/auth";
import {
  getToken,
  setToken as persistToken,
  clearToken,
  registerUnauthorizedHandler,
} from "../api/client";

export const AuthContext = createContext(null);

const ROLE_RANK = { author: 1, editor: 2, superAdmin: 3 };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | authenticated | guest

  const logout = useCallback(async (options = {}) => {
    if (!options.skipServerCall) {
      await authApi.logout();
    }
    clearToken();
    setUser(null);
    setStatus("guest");
  }, []);

  // Restore session on load, and react to 401s from anywhere in the app.
  useEffect(() => {
    registerUnauthorizedHandler(() => {
      setUser(null);
      setStatus("guest");
    });

    const token = getToken();
    if (!token) {
      setStatus("guest");
      return;
    }
    authApi
      .me()
      .then((res) => {
        setUser(res?.data ?? res?.user ?? res);
        setStatus("authenticated");
      })
      .catch(() => {
        clearToken();
        setStatus("guest");
      });
  }, []);

  const login = useCallback(async (email, password, remember) => {
    const res = await authApi.login(email, password);
    const token = res?.data?.token || res?.token || res?.accessToken;
    const loggedInUser = res?.data?.user || res?.user || res?.data;
    if (!token) {
      throw { message: "Login response did not include a token." };
    }
    persistToken(token, remember);
    setUser(loggedInUser);
    setStatus("authenticated");
    return loggedInUser;
  }, []);

  const hasRole = useCallback(
    (...roles) => {
      if (!user) return false;
      return roles.includes(user.role);
    },
    [user]
  );

  const hasAtLeast = useCallback(
    (role) => {
      if (!user) return false;
      return (ROLE_RANK[user.role] ?? 0) >= (ROLE_RANK[role] ?? 99);
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      setUser,
      status,
      isAuthenticated: status === "authenticated",
      isLoading: status === "loading",
      login,
      logout,
      hasRole,
      hasAtLeast,
    }),
    [user, status, login, logout, hasRole, hasAtLeast]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
