import { useState } from "react";
import AdminConfirmDialog from "@/components/admin/AdminConfirmDialog";
import AdminPage from "@/components/admin/AdminPage";
import { showAdminError, showAdminSuccess } from "@/components/admin/adminToast";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { fieldClass, labelClass, primaryButtonClass } from "@/lib/admin";

const PASSWORD_FORM_ID = "admin-reset-password-form";
const emptyPasswords = { current: "", next: "", confirm: "" };
const passwordFields = [
  { field: "current", label: "Current password", autoComplete: "current-password" },
  { field: "next", label: "New password", autoComplete: "new-password" },
  { field: "confirm", label: "Confirm new password", autoComplete: "new-password" },
];

function AdminResetPasswordPage() {
  const { updateAdminPassword } = useAuth();
  const [passwords, setPasswords] = useState(emptyPasswords);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    let error;
    if (!passwords.current || !passwords.next || !passwords.confirm) {
      error = "Please fill in all password fields.";
    } else if (passwords.next.length < 8) {
      error = "New password must be at least 8 characters.";
    } else if (passwords.next !== passwords.confirm) {
      error = "New password and confirmation do not match.";
    }

    if (error) {
      showAdminError("Could not reset password", error);
      return;
    }

    setIsConfirmOpen(true);
  };

  const handleConfirmReset = async () => {
    if (isSaving) return;

    setIsSaving(true);
    try {
      if (!(await updateAdminPassword(passwords.current, passwords.next))) {
        setPasswords((previous) => ({ ...previous, current: "" }));
        showAdminError("Could not reset password", "Current password is incorrect.");
        return;
      }

      setPasswords(emptyPasswords);
      showAdminSuccess("Password updated", "Your password has been successfully reset");
    } catch {
      showAdminError("Could not reset password", "The browser could not save your new password. Please try again.");
    } finally {
      setIsSaving(false);
      setIsConfirmOpen(false);
    }
  };

  return (
    <AdminPage
      title="Reset password"
      actions={
        <button type="submit" form={PASSWORD_FORM_ID} className={primaryButtonClass}>
          Reset password
        </button>
      }
    >
      <form id={PASSWORD_FORM_ID} onSubmit={handleSubmit} noValidate className="max-w-[480px] space-y-7">
        {passwordFields.map(({ field, label, autoComplete }) => {
          const id = `admin-password-${field}`;
          return (
            <div key={id}>
              <label htmlFor={id} className={labelClass}>{label}</label>
              <Input
                id={id}
                type="password"
                required
                autoComplete={autoComplete}
                placeholder={label}
                value={passwords[field]}
                onChange={(event) => {
                  const { value } = event.target;
                  setPasswords((previous) => ({ ...previous, [field]: value }));
                }}
                className={fieldClass}
              />
            </div>
          );
        })}
      </form>

      <AdminConfirmDialog
        open={isConfirmOpen}
        title="Reset password"
        description="Do you want to reset your password?"
        confirmLabel="Reset"
        pending={isSaving}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </AdminPage>
  );
}

export default AdminResetPasswordPage;
