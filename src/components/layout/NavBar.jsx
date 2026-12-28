import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  LogOut,
  RotateCcw,
  Shield,
  User,
} from "lucide-react";
import logoImg from "@/assets/hh..png";
import UserAvatar from "@/components/member/UserAvatar";
import { mockNotifications } from "@/data/notifications";
import { useAuth } from "@/hooks/useAuth";

const loginButtonClass =
  "inline-flex items-center justify-center gap-[6px] px-[40px] py-[12px] bg-white border border-[#75716B] rounded-full font-['Poppins'] font-medium text-[16px] leading-[24px] tracking-normal text-[#26231E] hover:bg-stone-100 transition";
const signUpButtonClass =
  "inline-flex items-center justify-center gap-[6px] px-[40px] py-[12px] bg-[#26231E] rounded-full font-['Poppins'] font-medium text-[16px] leading-[24px] tracking-normal text-white hover:opacity-90 transition";

const userMenuItems = [
  { to: "/profile", label: "Profile", icon: User },
  { to: "/reset-password", label: "Reset password", icon: RotateCcw },
  { to: "/admin/login", label: "Admin panel", icon: Shield },
];

function NavBar() {
  const navigate = useNavigate();
  const { currentUser, isLoggedIn, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const userMenuRef = useRef(null);
  const notificationRef = useRef(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const closeDropdowns = () => {
    setIsUserMenuOpen(false);
    setIsNotificationOpen(false);
  };

  const handleLogout = () => {
    closeMenu();
    closeDropdowns();
    logout();
    navigate("/");
  };

  // ปิดเมนูเมื่อคลิกนอกกล่อง
  useEffect(() => {
    const handlePointerDown = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const notificationList = (
    <div className="absolute right-0 z-20 mt-3 w-[320px] overflow-hidden rounded-[16px] border border-[#DAD6D1] bg-white shadow-lg">
      <p className="border-b border-[#DAD6D1] px-4 py-3 font-['Poppins'] text-[16px] leading-[24px] font-semibold text-[#26231E]">
        Notifications
      </p>
      <ul>
        {mockNotifications.map((notification) => (
          <li key={notification.id} className="border-b border-[#EFEEEC] last:border-b-0">
            {notification.postId ? (
              <Link
                to={`/post/${notification.postId}`}
                onClick={() => {
                  closeDropdowns();
                  closeMenu();
                }}
                className="block px-4 py-3 hover:bg-[#F9F8F6]"
              >
                <p className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#26231E]">
                  {notification.title}
                </p>
                <p className="mt-1 font-['Poppins'] text-[12px] leading-[20px] text-[#75716B]">
                  {notification.message}
                </p>
                <p className="mt-1 font-['Poppins'] text-[12px] leading-[20px] text-[#B3B0AB]">
                  {notification.time}
                </p>
              </Link>
            ) : (
              <div className="px-4 py-3">
                <p className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#26231E]">
                  {notification.title}
                </p>
                <p className="mt-1 font-['Poppins'] text-[12px] leading-[20px] text-[#75716B]">
                  {notification.message}
                </p>
                <p className="mt-1 font-['Poppins'] text-[12px] leading-[20px] text-[#B3B0AB]">
                  {notification.time}
                </p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );

  const userDropdown = (
    <div className="absolute right-0 z-20 mt-3 w-[220px] overflow-hidden rounded-[16px] border border-[#DAD6D1] bg-white py-2 shadow-lg">
      {userMenuItems.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => {
              closeDropdowns();
              closeMenu();
            }}
            className="flex items-center gap-3 px-4 py-3 font-['Poppins'] text-[16px] leading-[24px] text-[#43403B] hover:bg-[#F9F8F6]"
          >
            <Icon className="size-4" strokeWidth={1.75} />
            {item.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={handleLogout}
        className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 font-['Poppins'] text-[16px] leading-[24px] text-[#43403B] hover:bg-[#F9F8F6]"
      >
        <LogOut className="size-4" strokeWidth={1.75} />
        Log out
      </button>
    </div>
  );

  return (
    <nav className="w-full bg-[#F9F8F6] border-b border-[#DAD6D1]">
      <div className="max-w-[1440px] mx-auto min-h-[80px] py-[16px] px-6 lg:px-[120px] flex items-center justify-between">
        {/* โลโก้เว็บไซต์ */}
        <Link to="/" className="inline-block">
          <img
            src={logoImg}
            alt="hh. logo"
            className="w-[41.56px] h-[21.91px] object-contain"
          />
        </Link>

        {/* ปุ่ม Log in และ Sign up หรือเมนูผู้ใช้หลังเข้าสู่ระบบ */}
        <div className="hidden md:flex items-center space-x-3">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <div className="relative" ref={notificationRef}>
                <button
                  type="button"
                  aria-label="Notifications"
                  aria-expanded={isNotificationOpen}
                  onClick={() => {
                    setIsNotificationOpen((open) => !open);
                    setIsUserMenuOpen(false);
                  }}
                  className="relative cursor-pointer p-1 text-[#26231E]"
                >
                  <Bell className="size-6" strokeWidth={1.75} />
                  <span className="absolute top-1 right-1 size-2 rounded-full bg-[#F04438]" />
                </button>
                {isNotificationOpen ? notificationList : null}
              </div>

              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  aria-expanded={isUserMenuOpen}
                  onClick={() => {
                    setIsUserMenuOpen((open) => !open);
                    setIsNotificationOpen(false);
                  }}
                  className="flex cursor-pointer items-center gap-3"
                >
                  <UserAvatar
                    src={currentUser.avatar}
                    name={currentUser.name}
                    className="size-10"
                  />
                  <span className="font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E]">
                    {currentUser.name}
                  </span>
                  <ChevronDown className="size-4 text-[#26231E]" strokeWidth={1.75} />
                </button>
                {isUserMenuOpen ? userDropdown : null}
              </div>
            </div>
          ) : (
            <>
              <Link to="/login" className={loginButtonClass}>
                Log in
              </Link>
              <Link to="/signup" className={signUpButtonClass}>
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* ปุ่มเมนู 3 ขีด (แสดงเฉพาะหน้าจอมือถือ) */}
        <button
          className="md:hidden p-2 text-[#26231E]"
          aria-label={isMenuOpen ? "Close menu" : "Menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden flex flex-col gap-3 px-6 pb-4"
        >
          {isLoggedIn ? (
            <>
              <div className="flex items-center gap-3 px-1 py-2">
                <UserAvatar
                  src={currentUser.avatar}
                  name={currentUser.name}
                  className="size-10"
                />
                <span className="font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E]">
                  {currentUser.name}
                </span>
              </div>
              <div className="relative" ref={notificationRef}>
                <button
                  type="button"
                  onClick={() => setIsNotificationOpen((open) => !open)}
                  className="flex w-full cursor-pointer items-center gap-3 px-1 py-2 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E]"
                >
                  <span className="relative">
                    <Bell className="size-5" strokeWidth={1.75} />
                    <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-[#F04438]" />
                  </span>
                  Notifications
                </button>
                {isNotificationOpen ? notificationList : null}
              </div>
              {userMenuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-1 py-2 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E]"
                  >
                    <Icon className="size-4" strokeWidth={1.75} />
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={handleLogout}
                className="flex cursor-pointer items-center gap-3 px-1 py-2 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E]"
              >
                <LogOut className="size-4" strokeWidth={1.75} />
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={loginButtonClass} onClick={closeMenu}>
                Log in
              </Link>
              <Link to="/signup" className={signUpButtonClass} onClick={closeMenu}>
                Sign up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default NavBar;
