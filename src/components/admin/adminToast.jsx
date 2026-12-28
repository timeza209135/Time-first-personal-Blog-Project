import { toast } from "sonner";
import { X } from "lucide-react";

// แจ้งเตือนแบบแถบยาวที่มุมขวาล่างของหน้า admin
function showAdminToast(title, description, { id, color }) {
  toast.custom(
    (toastId) => (
      <div
        role={color === "red" ? "alert" : "status"}
        className={`flex w-full items-start justify-between gap-4 rounded-lg p-4 text-white ${
          color === "red" ? "bg-[#F04438]" : "bg-[#12B76A]"
        } ${id === "admin-login-error" ? "font-['Poppins']" : "font-admin"}`}
      >
        <div>
          <p className="text-[16px] leading-[24px] font-semibold sm:text-[20px] sm:leading-[32px]">
            {title}
          </p>
          <p className="mt-1 text-[14px] leading-[22px]">{description}</p>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={() => toast.dismiss(toastId)}
          className="mt-1 shrink-0 cursor-pointer hover:opacity-80"
        >
          <X className="size-5" strokeWidth={1.75} />
        </button>
      </div>
    ),
    { id, className: "admin-toast" },
  );
}

export function showAdminSuccess(title, description) {
  showAdminToast(title, description, { id: "admin-success", color: "green" });
}

export function showAdminError(title, description, id = "admin-error") {
  showAdminToast(title, description, { id, color: "red" });
}

export function showArticleStorageError() {
  showAdminError(
    "Could not save changes",
    "Browser storage may be full or unavailable. Free some space or try a smaller image.",
  );
}
