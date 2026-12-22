import { useState } from "react";
import { Copy, Smile } from "lucide-react";

// แถบไลค์ คัดลอกลิงก์ และแชร์ของหน้าบทความ
function LikeShareBar({ likes, onLike }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy link:", error);
    }
  };

  return (
    <div className="mt-10 flex flex-col gap-4 rounded-[16px] bg-[#EFEEEC] px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="button"
        onClick={onLike}
        className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DAD6D1] bg-white px-6 font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E]"
      >
        <Smile className="size-5" strokeWidth={1.75} />
        {likes}
      </button>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DAD6D1] bg-white px-6 font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E]"
        >
          <Copy className="size-4" strokeWidth={1.75} />
          {copied ? "Copied" : "Copy link"}
        </button>
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
          className="flex size-12 items-center justify-center rounded-full bg-[#3a3a3a] font-['Poppins'] text-[18px] font-semibold text-white hover:bg-black hover:-translate-y-0.5 transition duration-200"
        >
          f
        </a>
        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className="flex size-12 items-center justify-center rounded-full bg-[#3a3a3a] font-['Poppins'] text-[14px] font-semibold text-white hover:bg-black hover:-translate-y-0.5 transition duration-200"
        >
          in
        </a>
        <a
          href="https://twitter.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Twitter"
          className="flex size-12 items-center justify-center rounded-full bg-[#3a3a3a] font-['Poppins'] text-[16px] font-semibold text-white hover:bg-black hover:-translate-y-0.5 transition duration-200"
        >
          𝕏
        </a>
      </div>
    </div>
  );
}

export default LikeShareBar;
