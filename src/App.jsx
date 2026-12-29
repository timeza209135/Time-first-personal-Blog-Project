import { matchPath, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider } from "./contexts/AuthProvider";
import NavBar from "./components/layout/NavBar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminProtectedRoute from "./components/auth/AdminProtectedRoute";
import HomePage from "./pages/HomePage";
import ViewPostPage from "./pages/ViewPostPage";
import SignUpPage from "./pages/SignUpPage";
import SignUpSuccessPage from "./pages/SignUpSuccessPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import AdminPanelPage from "./pages/AdminPanelPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminLayout from "./components/admin/AdminLayout";
import ArticleManagementPage from "./pages/admin/ArticleManagementPage";
import ArticleFormPage from "./pages/admin/ArticleFormPage";
import CategoryManagementPage from "./pages/admin/CategoryManagementPage";
import CategoryFormPage from "./pages/admin/CategoryFormPage";
import AdminProfilePage from "./pages/admin/AdminProfilePage";
import AdminNotificationPage from "./pages/admin/AdminNotificationPage";
import AdminResetPasswordPage from "./pages/admin/AdminResetPasswordPage";
import NotFoundPage from "./pages/NotFoundPage";
import {
  ADMIN_NOTIFICATION_PATH,
  ADMIN_PROFILE_PATH,
  ADMIN_RESET_PASSWORD_PATH,
  ARTICLE_MANAGEMENT_PATH,
  CATEGORY_MANAGEMENT_PATH,
} from "./lib/admin";

const memberPaths = ["/profile", "/reset-password", "/admin"];

function App() {
  const location = useLocation();
  const isAdminPage =
    Boolean(matchPath("/admin/*", location.pathname)) &&
    !matchPath("/admin", location.pathname);
  const hideFooter = isAdminPage || memberPaths.includes(location.pathname);

  return (
    // โครงหน้าเว็บทั้งหน้า
    <AuthProvider>
      <div className="min-h-screen bg-[#F9F8F6] font-sans text-stone-800">
        <ScrollToTop />
        {isAdminPage ? null : <NavBar />}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:postId" element={<ViewPostPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/signup/success" element={<SignUpSuccessPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reset-password"
            element={
              <ProtectedRoute>
                <ResetPasswordPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminPanelPage />
              </ProtectedRoute>
            }
          />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }
          >
            <Route path={ARTICLE_MANAGEMENT_PATH}>
              <Route index element={<ArticleManagementPage />} />
              <Route path="create" element={<ArticleFormPage />} />
              <Route path=":articleId" element={<ArticleFormPage />} />
            </Route>
            <Route path={CATEGORY_MANAGEMENT_PATH}>
              <Route index element={<CategoryManagementPage />} />
              <Route path="create" element={<CategoryFormPage />} />
              <Route path=":categoryId" element={<CategoryFormPage />} />
            </Route>
            <Route path={ADMIN_PROFILE_PATH} element={<AdminProfilePage />} />
            <Route path={ADMIN_NOTIFICATION_PATH} element={<AdminNotificationPage />} />
            <Route path={ADMIN_RESET_PASSWORD_PATH} element={<AdminResetPasswordPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        {hideFooter ? null : <Footer />}
        <Toaster position="bottom-right" closeButton />
      </div>
    </AuthProvider>
  );
}

export default App;
