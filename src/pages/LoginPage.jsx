import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasError, setHasError] = useState(false);

  // กด Log in แล้วจำลองผลสำเร็จหรือไม่สำเร็จ โดยยังไม่บันทึกข้อมูลจริง
  const handleSubmit = (event) => {
    event.preventDefault();

    const isLoggedIn = login(email, password);

    if (!isLoggedIn) {
      setHasError(true);
      toast.error("Your password is incorrect or this email doesn't exist", {
        description: "Please try another password or email",
        icon: null,
        classNames: {
          toast: "!bg-[#F04438] !text-white !border-none",
          title: "!text-white !font-semibold",
          description: "!text-white",
          closeButton: "!bg-[#F04438] !text-white !border-white/40",
        },
      });
      return;
    }

    setHasError(false);
    navigate("/");
  };

  const inputClassName = `mt-1 h-12 rounded-lg bg-white px-4 font-['Poppins'] text-[16px] leading-[24px] shadow-none placeholder:text-[#75716B] focus-visible:ring-0 md:text-[16px] ${
    hasError
      ? "border-[#D92D20] text-[#D92D20] focus-visible:border-[#D92D20]"
      : "border-[#DAD6D1] text-[#26231E] focus-visible:border-[#75716B]"
  }`;

  return (
    <main className="flex justify-center bg-[#F9F8F6] px-6 py-10 lg:py-[60px]">
      <section className="w-full max-w-[798px] rounded-[16px] bg-[#EFEEEC] px-6 py-10 sm:px-16 sm:py-14">
        <h1 className="text-center font-['Poppins'] text-[32px] leading-[40px] font-semibold text-[#26231E] lg:text-[40px] lg:leading-[48px]">
          Log in
        </h1>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex w-full max-w-[480px] flex-col gap-6"
        >
          <div>
            <label
              htmlFor="login-email"
              className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]"
            >
              Email
            </label>
            <Input
              id="login-email"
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
            <label
              htmlFor="login-password"
              className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]"
            >
              Password
            </label>
            <Input
              id="login-password"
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

          <div className="mt-2 flex justify-center">
            <button
              type="submit"
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-10 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
            >
              Log in
            </button>
          </div>
        </form>

        <p className="mt-6 text-center font-['Poppins'] text-[14px] leading-[22px] text-[#75716B]">
          Don't have any account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-[#26231E] underline underline-offset-2 hover:opacity-80"
          >
            Sign up
          </Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
