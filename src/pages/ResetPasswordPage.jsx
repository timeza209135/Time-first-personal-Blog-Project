import { useState } from "react";
import { toast } from "sonner";
import ConfirmResetDialog from "@/components/member/ConfirmResetDialog";
import MemberLayout from "@/components/member/MemberLayout";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";

const fieldClassName =
  "mt-1 h-12 rounded-lg border-[#DAD6D1] bg-white px-4 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E] shadow-none placeholder:text-[#75716B] focus-visible:border-[#75716B] focus-visible:ring-0 md:text-[16px]";

function ResetPasswordPage() {
  const { updatePassword } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // ตรวจข้อมูลก่อน แล้วค่อยเปิดกล่องยืนยัน
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match");
      return;
    }

    setIsConfirmOpen(true);
  };

  // ยืนยันแล้วจึงเปลี่ยนรหัสผ่าน
  const handleConfirmReset = () => {
    const didUpdate = updatePassword(currentPassword, newPassword);
    setIsConfirmOpen(false);

    if (!didUpdate) {
      toast.error("Current password is incorrect");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    toast.success("Password updated", {
      description: "Your password has been successfully reset",
    });
  };

  return (
    <MemberLayout title="Reset password">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[560px] rounded-[16px] bg-[#EFEEEC] px-6 py-8 sm:px-8"
      >
        <div className="flex flex-col gap-5">
          <div>
            <label
              htmlFor="current-password"
              className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]"
            >
              Current password
            </label>
            <Input
              id="current-password"
              type="password"
              placeholder="Current password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              className={fieldClassName}
            />
          </div>

          <div>
            <label
              htmlFor="new-password"
              className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]"
            >
              New password
            </label>
            <Input
              id="new-password"
              type="password"
              placeholder="New password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              className={fieldClassName}
            />
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]"
            >
              Confirm new password
            </label>
            <Input
              id="confirm-password"
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className={fieldClassName}
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-8 inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-8 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
        >
          Reset password
        </button>
      </form>

      <ConfirmResetDialog
        open={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </MemberLayout>
  );
}

export default ResetPasswordPage;
