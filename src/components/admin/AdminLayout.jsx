import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Bell,
  ExternalLink,
  FileText,
  Folder,
  LogOut,
  Menu,
  RotateCcw,
  User,
  X,
} from "lucide-react";
import logoImg from "@/assets/hh..png";
import { ArticlesProvider } from "@/contexts/ArticlesProvider";
import { useAuth } from "@/hooks/useAuth";
import { ARTICLE_MANAGEMENT_PATH, CATEGORY_MANAGEMENT_PATH } from "@/lib/admin";

// เมนูที่ยังไม่ได้ทำ จะแสดงไว้ก่อนโดยยังกดไม่ได้
const menuItems = [
  { to: ARTICLE_MANAGEMENT_PATH, label: "Article management", icon: FileText },
  { to: CATEGORY_MANAGEMENT_PATH, label: "Category management", icon: Folder },
  { label: "Profile", icon: User },
  { label: "Notification", icon: Bell },
  { label: "Reset password", icon: RotateCcw },
];

const menuItemClass =
  "flex h-16 w-full items-center gap-3 px-5 text-left text-[16px] leading-[24px] font-medium";

// โครงหน้า admin ที่มี sidebar ด้านซ้าย
function AdminLayout() {
  const navigate = useNavigate();
  const { adminLogout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  const handleLogout = () => {
    adminLogout();
    navigate("/admin/login");
  };

  return (
    <ArticlesProvider>
      <div className="min-h-screen bg-[#F9F8F6] font-admin lg:flex">
        {/* แถบเปิดเมนูบนมือถือ */}
        <div className="flex h-16 items-center justify-between bg-[#EFEEEC] px-6 lg:hidden">
          <img src={logoImg} alt="hh. logo" className="h-6 w-auto" />
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={isSidebarOpen}
            onClick={() => setIsSidebarOpen(true)}
            className="cursor-pointer text-[#26231E]"
          >
            <Menu className="size-6" strokeWidth={1.75} />
          </button>
        </div>

        {isSidebarOpen ? (
          <div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            onClick={closeSidebar}
          />
        ) : null}

        <aside
          className={`${
            isSidebarOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden"
          } w-[280px] shrink-0 flex-col overflow-y-auto bg-[#EFEEEC] lg:sticky lg:top-0 lg:flex lg:h-screen`}
        >
          <div className="relative px-6 pt-10 pb-10 lg:pt-[88px] lg:pb-[60px]">
            <img src={logoImg} alt="hh. logo" className="h-8 w-auto" />
            <p className="mt-4 text-[20px] leading-[32px] font-semibold text-[#B65320]">
              Admin panel
            </p>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeSidebar}
              className="absolute top-4 right-4 cursor-pointer text-[#26231E] lg:hidden"
            >
              <X className="size-5" strokeWidth={1.75} />
            </button>
          </div>

          <nav aria-label="Admin menu">
            {menuItems.map(({ to, label, icon: Icon }) =>
              to ? (
                <NavLink
                  key={label}
                  to={to}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `${menuItemClass} ${
                      isActive
                        ? "bg-[#DAD6D1] text-[#43403B]"
                        : "text-[#75716B] hover:bg-[#E5E3DF]"
                    }`
                  }
                >
                  <Icon className="size-5 shrink-0" strokeWidth={1.75} />
                  {label}
                </NavLink>
              ) : (
                <span
                  key={label}
                  aria-disabled="true"
                  title="Coming soon"
                  className={`${menuItemClass} cursor-not-allowed text-[#75716B]`}
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                  {label}
                </span>
              ),
            )}
          </nav>

          <div className="mt-auto pb-4">
            <Link
              to="/"
              className={`${menuItemClass} text-[#75716B] hover:bg-[#E5E3DF]`}
            >
              <ExternalLink className="size-5" strokeWidth={1.75} />
              hh. website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className={`${menuItemClass} cursor-pointer border-t border-[#DAD6D1] text-[#75716B] hover:bg-[#E5E3DF]`}
            >
              <LogOut className="size-5" strokeWidth={1.75} />
              Log out
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </ArticlesProvider>
  );
}

export default AdminLayout;
