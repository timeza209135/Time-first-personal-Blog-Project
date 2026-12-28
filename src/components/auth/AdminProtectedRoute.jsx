import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

// กันหน้า admin ถ้ายังไม่ล็อกอินให้ไปหน้า Log in ของ admin
function AdminProtectedRoute({ children }) {
  const { isAdminLoggedIn } = useAuth();

  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default AdminProtectedRoute;
