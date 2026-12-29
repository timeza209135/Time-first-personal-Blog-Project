import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { primaryButtonClass, secondaryButtonClass } from "@/lib/admin";

function AdminConfirmDialog({ open, title, description, confirmLabel, onClose, onConfirm, pending = false }) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef(null);
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    dialog.showModal();
    cancelRef.current.focus();
    return () => dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      aria-busy={pending}
      className="fixed inset-0 m-auto w-[calc(100%_-_32px)] max-w-[480px] rounded-[16px] bg-[#F9F8F6] px-4 pt-12 pb-8 text-center backdrop:bg-black/40 sm:px-10 sm:pt-16 sm:pb-10"
      onCancel={(event) => {
        event.preventDefault();
        if (!pending) onClose();
      }}
      onClick={(event) => {
        if (pending || event.target !== event.currentTarget) return;

        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        aria-label="Close dialog"
        disabled={pending}
        onClick={onClose}
        className="absolute top-5 right-5 cursor-pointer text-[#75716B] hover:text-[#26231E]"
      >
        <X className="size-6" strokeWidth={1.75} />
      </button>
      <h2 id={titleId} className="text-[24px] leading-[32px] font-semibold text-[#26231E]">
        {title}
      </h2>
      <p id={descriptionId} className="mt-6 text-[16px] leading-[24px] text-[#75716B]">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <button ref={cancelRef} type="button" disabled={pending} onClick={onClose} className={secondaryButtonClass}>
          Cancel
        </button>
        <button type="button" disabled={pending} onClick={onConfirm} className={primaryButtonClass}>
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}

export default AdminConfirmDialog;
