import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { isEmailTaken } from "@/lib/auth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SignUpField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  error,
  onChange,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]"
      >
        {label}
      </label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={`mt-1 h-12 rounded-lg bg-white px-4 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E] shadow-none placeholder:text-[#75716B] focus-visible:ring-0 md:text-[16px] ${
          error
            ? "border-[#D92D20] text-[#D92D20] focus-visible:border-[#D92D20]"
            : "border-[#DAD6D1] focus-visible:border-[#75716B]"
        }`}
      />
      {error ? (
        <p className="mt-1 font-['Poppins'] text-[12px] leading-[18px] text-[#D92D20]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SignUpPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nameErrorMessage, setNameErrorMessage] = useState("");
  const [usernameErrorMessage, setUsernameErrorMessage] = useState("");
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");

  // กด Sign up แล้วตรวจข้อมูล ถ้าผ่านให้ไปหน้าสำเร็จ โดยยังไม่บันทึกข้อมูลจริง
  const handleSubmit = (event) => {
    event.preventDefault();

    const nameError = name.trim() === "";
    const usernameError = username.trim() === "";
    const emailEmpty = email.trim() === "";
    const emailInvalid = !emailEmpty && !EMAIL_PATTERN.test(email.trim());
    const emailTaken = !emailEmpty && !emailInvalid && isEmailTaken(email);
    const passwordEmpty = password.trim() === "";
    const passwordTooShort = !passwordEmpty && password.length < 8;

    setNameErrorMessage(nameError ? "Please enter your name." : "");
    setUsernameErrorMessage(usernameError ? "Please enter a username." : "");

    if (emailEmpty) {
      setEmailErrorMessage("Please enter your email.");
    } else if (emailInvalid) {
      setEmailErrorMessage("Email must be a valid email");
    } else if (emailTaken) {
      setEmailErrorMessage("Email is already taken, Please try another email.");
    } else {
      setEmailErrorMessage("");
    }

    if (passwordEmpty) {
      setPasswordErrorMessage("Please enter a password.");
    } else if (passwordTooShort) {
      setPasswordErrorMessage("Password must be at least 8 characters");
    } else {
      setPasswordErrorMessage("");
    }

    if (
      nameError ||
      usernameError ||
      emailEmpty ||
      emailInvalid ||
      emailTaken ||
      passwordEmpty ||
      passwordTooShort
    ) {
      return;
    }

    navigate("/signup/success");
  };

  return (
    <main className="flex justify-center bg-[#F9F8F6] px-6 py-10 lg:py-[60px]">
      <section className="w-full max-w-[798px] rounded-[16px] bg-[#EFEEEC] px-6 py-10 sm:px-16 sm:py-14">
        <h1 className="text-center font-['Poppins'] text-[32px] leading-[40px] font-semibold text-[#26231E] lg:text-[40px] lg:leading-[48px]">
          Sign up
        </h1>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex w-full max-w-[480px] flex-col gap-6"
        >
          <SignUpField
            id="name"
            label="Name"
            placeholder="Full name"
            value={name}
            error={nameErrorMessage}
            onChange={(event) => {
              setName(event.target.value);
              setNameErrorMessage("");
            }}
          />
          <SignUpField
            id="username"
            label="Username"
            placeholder="Username"
            value={username}
            error={usernameErrorMessage}
            onChange={(event) => {
              setUsername(event.target.value);
              setUsernameErrorMessage("");
            }}
          />
          <SignUpField
            id="email"
            label="Email"
            type="email"
            placeholder="Email"
            value={email}
            error={emailErrorMessage}
            onChange={(event) => {
              setEmail(event.target.value);
              setEmailErrorMessage("");
            }}
          />
          <SignUpField
            id="password"
            label="Password"
            type="password"
            placeholder="Password"
            value={password}
            error={passwordErrorMessage}
            onChange={(event) => {
              setPassword(event.target.value);
              setPasswordErrorMessage("");
            }}
          />

          <div className="mt-2 flex justify-center">
            <button
              type="submit"
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-10 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
            >
              Sign up
            </button>
          </div>
        </form>

        <p className="mt-6 text-center font-['Poppins'] text-[14px] leading-[22px] text-[#75716B]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#26231E] underline underline-offset-2 hover:opacity-80"
          >
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}

export default SignUpPage;
