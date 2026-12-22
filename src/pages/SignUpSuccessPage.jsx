import { Link } from "react-router-dom";
import { Check } from "lucide-react";

function SignUpSuccessPage() {
  return (
    <main className="flex justify-center bg-[#F9F8F6] px-6 py-10 lg:py-[60px]">
      <section className="flex w-full max-w-[798px] flex-col items-center rounded-[16px] bg-[#EFEEEC] px-6 py-16 text-center sm:py-20">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#12B76A]">
          <Check className="size-8 text-white" strokeWidth={3} />
        </div>

        <h1 className="mt-6 font-['Poppins'] text-[32px] leading-[40px] font-semibold text-[#26231E] lg:text-[40px] lg:leading-[48px]">
          Registration success
        </h1>

        <Link
          to="/"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#26231E] px-10 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
        >
          Continue
        </Link>
      </section>
    </main>
  );
}

export default SignUpSuccessPage;
