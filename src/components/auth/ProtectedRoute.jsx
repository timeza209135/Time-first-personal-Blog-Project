import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

// กันหน้าสมาชิก ถ้ายังไม่ล็อกอินให้ไปหน้า Log in และถ้าเพิ่งออกจากระบบให้กลับหน้าแรก
function ProtectedRoute({ children }) {
  const { isLoggedIn, loggedOut } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to={loggedOut ? "/" : "/login"} replace />;
  }

  return children;
}

export default ProtectedRoute;
