import { Link } from "react-router-dom";
import { CircleAlert } from "lucide-react";

function NotFoundPage() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F9F8F6] px-6 py-20 text-center">
      <CircleAlert className="size-12 text-[#26231E]" strokeWidth={1.5} />
      <h1 className="mt-6 font-['Poppins'] text-[24px] leading-[32px] font-semibold text-[#26231E]">
        Page Not Found
      </h1>
      <Link
        to="/"
        className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#26231E] px-8 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
      >
        Go To Homepage
      </Link>
    </main>
  );
}

export default NotFoundPage;
