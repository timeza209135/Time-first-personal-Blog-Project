import { useState } from "react";

// แปลงวันที่คอมเมนต์ให้อ่านง่าย ถ้ายังไม่มีวันที่ให้แสดงค่าว่าง
function formatCommentDate(dateValue) {
  if (!dateValue) {
    return "";
  }

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ส่วนแสดงความคิดเห็น รับรายการจากภายนอก และส่งข้อความกลับเมื่อกด Send
function CommentSection({
  comments = [],
  isLoggedIn = false,
  onRequireAuth,
  onSubmit,
}) {
  const [commentText, setCommentText] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedText = commentText.trim();

    if (!trimmedText) {
      return;
    }

    // ยังไม่ล็อกอิน ให้เปิดกล่องสร้างบัญชีหรือเข้าสู่ระบบ
    if (!isLoggedIn) {
      onRequireAuth?.();
      return;
    }

    await onSubmit?.(trimmedText);
    setCommentText("");
  };

  return (
    <section className="mt-10">
      <h2 className="font-['Poppins'] text-[24px] leading-[32px] font-semibold text-[#26231E]">
        Comment
      </h2>

      <form onSubmit={handleSubmit} className="mt-4">
        <textarea
          value={commentText}
          onChange={(event) => setCommentText(event.target.value)}
          placeholder="What are your thoughts?"
          className="min-h-[120px] w-full rounded-[12px] border border-[#DAD6D1] bg-white px-4 py-3 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E] outline-none placeholder:text-[#75716B]"
        />
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-8 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
          >
            Send
          </button>
        </div>
      </form>

      {comments.length > 0 ? (
        <div className="mt-8 flex flex-col gap-6">
          {comments.map((comment) => (
            <article
              key={comment.id}
              className="border-b border-[#DAD6D1] pb-6 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                {comment.avatar ? (
                  <img
                    src={comment.avatar}
                    alt={comment.name}
                    className="size-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex size-10 items-center justify-center rounded-full bg-[#DAD6D1] font-['Poppins'] text-[14px] font-medium text-[#26231E]">
                    {comment.name?.charAt(0) || "?"}
                  </div>
                )}
                <div>
                  <p className="font-['Poppins'] text-[16px] leading-[24px] font-semibold text-[#26231E]">
                    {comment.name}
                  </p>
                  <p className="font-['Poppins'] text-[12px] leading-[20px] text-[#75716B]">
                    {formatCommentDate(comment.createdAt || comment.date)}
                  </p>
                </div>
              </div>
              <p className="mt-3 font-['Poppins'] text-[16px] leading-[24px] text-[#43403B]">
                {comment.text}
              </p>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default CommentSection;
