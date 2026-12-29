import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AuthContext } from "@/contexts/auth-context";
import {
  createMockUser,
  isMockLoginValid,
  loadMockAdminProfile,
  saveMockAdminPassword,
  saveMockAdminProfile,
  verifyMockAdminPassword,
} from "@/lib/auth";

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loggedOut, setLoggedOut] = useState(false);
  const [adminProfile, setAdminProfile] = useState(null);
  const adminSession = useRef(null);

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
  const adminLogin = useCallback(async (email, password) => {
    if (!isMockLoginValid(email, password) || !(await verifyMockAdminPassword(email, password))) {
      return false;
    }

    adminSession.current = { password };
    setAdminProfile(loadMockAdminProfile(email));
    return true;
  }, []);

  const adminLogout = useCallback(() => {
    adminSession.current = null;
    setAdminProfile(null);
  }, []);

  const updateAdminProfile = useCallback(({ name, username, avatar, bio }) => {
    if (!adminProfile) return false;

    const nextProfile = { ...adminProfile, name, username, avatar, bio };
    if (!saveMockAdminProfile(nextProfile)) return false;

    setAdminProfile(nextProfile);
    return true;
  }, [adminProfile]);

  const updateAdminPassword = useCallback(async (currentPassword, newPassword) => {
    if (!adminProfile || newPassword.length < 8) return false;

    const session = adminSession.current;
    if (!session || session.password !== currentPassword) return false;

    await saveMockAdminPassword(adminProfile.email, newPassword);
    session.password = newPassword;
    return true;
  }, [adminProfile]);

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
      adminProfile,
      isAdminLoggedIn: Boolean(adminProfile),
      adminLogin,
      adminLogout,
      updateAdminProfile,
      updateAdminPassword,
      logout,
      updateProfile,
      updatePassword,
    }),
    [
      currentUser,
      loggedOut,
      login,
      adminProfile,
      adminLogin,
      adminLogout,
      updateAdminProfile,
      updateAdminPassword,
      logout,
      updateProfile,
      updatePassword,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
