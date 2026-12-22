import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { Copy, Smile } from "lucide-react";
import AuthRequiredDialog from "@/components/AuthRequiredDialog";
import CommentSection from "./CommentSection";
import NotFoundPage from "../../components/NotFoundPage";

const POSTS_API_URL = "https://blog-post-project-api.vercel.app/posts";
const AUTHOR_IMAGE =
  "https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg";

// แปลงวันที่ ISO 8601 จาก API เป็นรูปแบบเช่น 11 September 2024
function formatPostDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function ViewPostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState([]);

  // ยังไม่มีระบบล็อกอิน จึงถือว่าผู้ใช้ยังไม่ได้ลงชื่อเข้าใช้
  const isLoggedIn = false;

  // ดึงบทความจาก API ตาม postId ใน URL
  useEffect(() => {
    let isCancelled = false;

    const fetchPost = async () => {
      setIsLoading(true);
      setIsNotFound(false);
      setPost(null);

      try {
        const response = await axios.get(`${POSTS_API_URL}/${postId}`);

        if (!isCancelled) {
          setPost(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch post:", error);

        if (!isCancelled) {
          setIsNotFound(true);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchPost();

    return () => {
      isCancelled = true;
    };
  }, [postId]);

  // ถ้ายังไม่ล็อกอิน ให้เปิดกล่องสร้างบัญชีหรือเข้าสู่ระบบ
  const requireAuth = () => {
    if (!isLoggedIn) {
      setIsAuthDialogOpen(true);
      return true;
    }

    return false;
  };

  const handleLike = () => {
    requireAuth();
  };

  // จุดต่อสำหรับส่งคอมเมนต์จริงในภายหลัง ตอนนี้ยังไม่มี API คอมเมนต์
  const handleSubmitComment = async (text) => {
    setComments((currentComments) => [
      {
        id: Date.now(),
        name: "You",
        createdAt: new Date().toISOString(),
        text,
      },
      ...currentComments,
    ]);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy link:", error);
    }
  };

  if (isLoading) {
    return (
      <main className="bg-[#F9F8F6] px-6 py-16">
        <p className="mx-auto max-w-[1200px] font-['Poppins'] text-[16px] leading-[24px] text-[#75716B]">
          Loading...
        </p>
      </main>
    );
  }

  if (isNotFound || !post) {
    return <NotFoundPage />;
  }

  return (
    <main className="bg-[#F9F8F6] px-6 py-8 lg:px-[120px] lg:py-10">
      <article className="mx-auto max-w-[1200px]">
        <img
          src={post.image}
          alt={post.title}
          className="h-[240px] w-full rounded-[16px] object-cover sm:h-[420px] lg:h-[520px]"
        />

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-green-200 px-3 py-1 font-['Poppins'] text-[14px] leading-[22px] font-medium text-green-600">
                {post.category}
              </span>
              <span className="font-['Poppins'] text-[14px] leading-[22px] text-[#75716B]">
                {formatPostDate(post.date)}
              </span>
            </div>

            <h1 className="mt-4 font-['Poppins'] text-[32px] leading-[40px] font-semibold text-[#26231E] lg:text-[40px] lg:leading-[48px]">
              {post.title}
            </h1>
            <p className="mt-4 font-['Poppins'] text-[16px] leading-[24px] text-[#75716B]">
              {post.description}
            </p>

            <div className="markdown mt-8">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
          </div>

          <aside className="h-fit rounded-[16px] bg-[#EFEEEC] p-6 lg:sticky lg:top-6">
            <div className="flex items-center gap-3">
              <img
                src={AUTHOR_IMAGE}
                alt={post.author}
                className="size-12 rounded-full object-cover"
              />
              <div>
                <p className="font-['Poppins'] text-[12px] leading-[20px] text-[#75716B]">
                  Author
                </p>
                <p className="font-['Poppins'] text-[16px] leading-[24px] font-semibold text-[#43403B]">
                  {post.author}
                </p>
              </div>
            </div>
            <p className="mt-4 font-['Poppins'] text-[14px] leading-[22px] text-[#75716B]">
              I am a pet enthusiast and freelance writer who specializes in
              animal behavior and care. With a deep love for cats, I enjoy
              sharing insights on feline companionship and wellness.
            </p>
            <p className="mt-4 font-['Poppins'] text-[14px] leading-[22px] text-[#75716B]">
              When I'm not writing, I spend time volunteering at my local animal
              shelter, helping cats find loving homes.
            </p>
          </aside>
        </div>

        {/* แถบไลค์ คัดลอกลิงก์ และแชร์ */}
        <div className="mt-10 flex flex-col gap-4 rounded-[16px] bg-[#EFEEEC] px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleLike}
            className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DAD6D1] bg-white px-6 font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E]"
          >
            <Smile className="size-5" strokeWidth={1.75} />
            {post.likes}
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

        <CommentSection
          comments={comments}
          isLoggedIn={isLoggedIn}
          onRequireAuth={() => setIsAuthDialogOpen(true)}
          onSubmit={handleSubmitComment}
        />
      </article>

      <AuthRequiredDialog
        open={isAuthDialogOpen}
        onClose={() => setIsAuthDialogOpen(false)}
      />
    </main>
  );
}

export default ViewPostPage;
