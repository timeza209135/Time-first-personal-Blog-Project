import { X } from "lucide-react";

// กล่องยืนยันก่อนเปลี่ยนรหัสผ่าน
function ConfirmResetDialog({ open, onClose, onConfirm }) {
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
        aria-labelledby="reset-password-title"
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
          id="reset-password-title"
          className="font-['Poppins'] text-[24px] leading-[32px] font-semibold text-[#26231E]"
        >
          Reset password
        </h2>
        <p className="mt-3 font-['Poppins'] text-[16px] leading-[24px] text-[#75716B]">
          Do you want to reset your password?
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-12 min-w-[120px] cursor-pointer items-center justify-center rounded-full border border-[#DAD6D1] bg-white px-8 font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E] hover:bg-stone-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex h-12 min-w-[120px] cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-8 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmResetDialog;
