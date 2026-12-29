import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { showAdminError } from "@/components/admin/adminToast";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";

const ERROR_TOAST_ID = "admin-login-error";

// แจ้งเตือนสีแดงเมื่อเข้าสู่ระบบ admin ไม่สำเร็จ
function showLoginError() {
  showAdminError(
    "Your password is incorrect or this email doesn't exist",
    "Please try another password or email",
    ERROR_TOAST_ID,
  );
}

function AdminLoginPage() {
  const navigate = useNavigate();
  const { adminLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasError, setHasError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      if (!(await adminLogin(email, password))) {
        setHasError(true);
        showLoginError();
        return;
      }

      setHasError(false);
      toast.dismiss(ERROR_TOAST_ID);
      navigate("/admin/article-management");
    } catch {
      showAdminError("Could not log in", "The browser could not verify your password. Please try again.", ERROR_TOAST_ID);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName = `mt-1 h-12 rounded-lg bg-white px-4 font-['Poppins'] text-[16px] leading-[24px] shadow-none placeholder:text-[#75716B] focus-visible:ring-0 aria-invalid:border-[#F04438] aria-invalid:ring-0 md:text-[16px] ${
    hasError
      ? "border-[#F04438] text-[#F04438] focus-visible:border-[#F04438]"
      : "border-[#DAD6D1] text-[#26231E] focus-visible:border-[#75716B]"
  }`;

  const labelClassName =
    "font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#75716B]";

  return (
    <main className="flex min-h-screen items-start justify-center bg-[#F9F8F6] px-6 py-10 lg:pt-[140px]">
      <section className="w-full max-w-[798px] rounded-[16px] bg-[#EFEEEC] px-6 py-10 sm:px-16 sm:py-[60px]">
        <p className="text-center font-['Poppins'] text-[20px] leading-[32px] font-semibold text-[#F2B68C]">
          Admin panel
        </p>
        <h1 className="mt-2 text-center font-['Poppins'] text-[32px] leading-[40px] font-semibold text-[#26231E] lg:text-[40px] lg:leading-[48px]">
          Log in
        </h1>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex w-full max-w-[560px] flex-col gap-7"
        >
          <div>
            <label htmlFor="admin-login-email" className={labelClassName}>
              Email
            </label>
            <Input
              id="admin-login-email"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setHasError(false);
              }}
              aria-invalid={hasError}
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="admin-login-password" className={labelClassName}>
              Password
            </label>
            <Input
              id="admin-login-password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setHasError(false);
              }}
              aria-invalid={hasError}
              className={inputClassName}
            />
          </div>

          <div className="mt-3 flex justify-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-10 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Log in
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default AdminLoginPage;
