import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./authStore";

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sahaaya_account"));
    } catch {
      return null;
    }
  });

  const login = (token, accountData) => {
    localStorage.setItem("sahaaya_token", token);
    localStorage.setItem("sahaaya_account", JSON.stringify(accountData));
    setAccount(accountData);
  };

  const updateAccount = useCallback((accountData) => {
    const updatedAccount = { ...account, ...accountData };
    localStorage.setItem("sahaaya_account", JSON.stringify(updatedAccount));
    setAccount(updatedAccount);
  }, [account]);

  const logout = () => {
    localStorage.removeItem("sahaaya_token");
    localStorage.removeItem("sahaaya_account");
    setAccount(null);
  };

  const role = account?.role || null;
  const value = useMemo(() => ({
    admin: role === "admin" ? account : null,
    user: role === "user" ? account : null,
    account,
    isAuthenticated: Boolean(account),
    isAdmin: role === "admin",
    isUser: role === "user",
    login,
    updateAccount,
    logout
  }), [account, role, updateAccount]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

