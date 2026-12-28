import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";

const ERROR_TOAST_ID = "admin-login-error";

// แจ้งเตือนสีแดงเมื่อเข้าสู่ระบบ admin ไม่สำเร็จ
function showLoginError() {
  toast.custom(
    (id) => (
      <div
        role="alert"
        className="flex w-full items-start justify-between gap-4 rounded-lg bg-[#F04438] p-4 font-['Poppins'] text-white"
      >
        <div>
          <p className="text-[16px] leading-[24px] font-semibold sm:text-[20px] sm:leading-[32px]">
            Your password is incorrect or this email doesn't exist
          </p>
          <p className="mt-1 text-[14px] leading-[22px]">
            Please try another password or email
          </p>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={() => toast.dismiss(id)}
          className="mt-1 shrink-0 cursor-pointer hover:opacity-80"
        >
          <X className="size-5" strokeWidth={1.75} />
        </button>
      </div>
    ),
    { id: ERROR_TOAST_ID, className: "admin-login-toast" },
  );
}

function AdminLoginPage() {
  const navigate = useNavigate();
  const { adminLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasError, setHasError] = useState(false);

  // กด Log in แล้วจำลองผลสำเร็จหรือไม่สำเร็จ โดยยังไม่บันทึกข้อมูลจริง
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!adminLogin(email, password)) {
      setHasError(true);
      showLoginError();
      return;
    }

    setHasError(false);
    toast.dismiss(ERROR_TOAST_ID);
    navigate("/admin/article-management");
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
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-10 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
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
