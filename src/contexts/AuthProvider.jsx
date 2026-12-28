import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "@/contexts/auth-context";
import { createMockUser, isMockLoginValid } from "@/lib/auth";

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loggedOut, setLoggedOut] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    localStorage.removeItem("blog-registered-users");
    localStorage.removeItem("blog-current-user");
  }, []);

  const login = useCallback((email, password) => {
    if (!isMockLoginValid(email, password)) {
      return false;
    }

    setLoggedOut(false);
    setCurrentUser(createMockUser(email, password));
    return true;
  }, []);

  // จำลองการเข้าสู่ระบบของ admin แยกจากสมาชิกทั่วไป
  const adminLogin = useCallback((email, password) => {
    if (!isMockLoginValid(email, password)) {
      return false;
    }

    setIsAdminLoggedIn(true);
    return true;
  }, []);

  const adminLogout = useCallback(() => {
    setIsAdminLoggedIn(false);
  }, []);

  const logout = useCallback(() => {
    setLoggedOut(true);
    setCurrentUser(null);
  }, []);

  const updateProfile = useCallback((profile) => {
    setCurrentUser((user) => {
      if (!user) {
        return user;
      }

      return {
        ...user,
        name: profile.name,
        username: profile.username,
        avatar: profile.avatar,
      };
    });
  }, []);

  const updatePassword = useCallback(
    (currentPassword, newPassword) => {
      if (!currentUser || currentUser.password !== currentPassword) {
        return false;
      }

      setCurrentUser({
        ...currentUser,
        password: newPassword,
      });
      return true;
    },
    [currentUser],
  );

  const value = useMemo(
    () => ({
      currentUser,
      isLoggedIn: Boolean(currentUser),
      loggedOut,
      login,
      isAdminLoggedIn,
      adminLogin,
      adminLogout,
      logout,
      updateProfile,
      updatePassword,
    }),
    [
      currentUser,
      loggedOut,
      login,
      isAdminLoggedIn,
      adminLogin,
      adminLogout,
      logout,
      updateProfile,
      updatePassword,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
