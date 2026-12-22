import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "@/contexts/auth-context";
import { isMockLoginValid } from "@/lib/auth";

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    localStorage.removeItem("blog-registered-users");
    localStorage.removeItem("blog-current-user");
  }, []);

  const login = useCallback((email, password) => {
    if (!isMockLoginValid(email, password)) {
      return false;
    }

    setCurrentUser({
      name: email.trim(),
      email: email.trim(),
    });

    return true;
  }, []);

  const value = useMemo(
    () => ({
      currentUser,
      isLoggedIn: Boolean(currentUser),
      login,
    }),
    [currentUser, login],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
