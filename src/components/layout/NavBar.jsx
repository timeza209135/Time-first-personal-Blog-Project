import { useState } from "react";
import { Link } from "react-router-dom";
import { CircleUser } from "lucide-react";
import logoImg from "@/assets/hh..png";
import { useAuth } from "@/hooks/useAuth";

const loginButtonClass =
  "inline-flex items-center justify-center gap-[6px] px-[40px] py-[12px] bg-white border border-[#75716B] rounded-full font-['Poppins'] font-medium text-[16px] leading-[24px] tracking-normal text-[#26231E] hover:bg-stone-100 transition";
const signUpButtonClass =
  "inline-flex items-center justify-center gap-[6px] px-[40px] py-[12px] bg-[#26231E] rounded-full font-['Poppins'] font-medium text-[16px] leading-[24px] tracking-normal text-white hover:opacity-90 transition";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, isLoggedIn } = useAuth();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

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

        {/* ปุ่ม Log in และ Sign up หรือชื่อผู้ใช้หลังเข้าสู่ระบบ */}
        <div className="hidden md:flex items-center space-x-3">
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <CircleUser className="size-8 text-[#26231E]" strokeWidth={1.5} />
              <span className="font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E]">
                {currentUser.name}
              </span>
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
            <div className="flex items-center gap-3 px-1 py-2">
              <CircleUser className="size-8 text-[#26231E]" strokeWidth={1.5} />
              <span className="font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E]">
                {currentUser.name}
              </span>
            </div>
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
