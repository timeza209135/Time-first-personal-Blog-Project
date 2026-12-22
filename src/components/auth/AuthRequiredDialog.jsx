import { Link } from "react-router-dom";
import { X } from "lucide-react";

// กล่องแจ้งให้สร้างบัญชีหรือเข้าสู่ระบบ ก่อนไลค์หรือแสดงความคิดเห็น
function AuthRequiredDialog({ open, onClose }) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-required-title"
        className="relative w-full max-w-[400px] rounded-[16px] bg-white px-8 py-10 text-center shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer text-[#75716B] hover:text-[#26231E]"
        >
          <X className="size-5" strokeWidth={1.75} />
        </button>

        <h2
          id="auth-required-title"
          className="font-['Poppins'] text-[24px] leading-[32px] font-semibold text-[#26231E]"
        >
          Create an account to continue
        </h2>

        <Link
          to="/signup"
          onClick={onClose}
          className="mt-8 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-[#26231E] font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
        >
          Create account
        </Link>

        <p className="mt-4 font-['Poppins'] text-[14px] leading-[22px] text-[#75716B]">
          Already have an account?{" "}
          <Link
            to="/login"
            onClick={onClose}
            className="cursor-pointer font-medium text-[#26231E] underline underline-offset-2"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AuthRequiredDialog;
