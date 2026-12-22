import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Search } from "lucide-react";
import BlogCard from "@/components/blog/BlogCard";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const POSTS_API_URL = "https://blog-post-project-api.vercel.app/posts";
const POSTS_PER_PAGE = 6;

// รายการหมวดหมู่สำหรับตัวกรอง
const categoryItems = [
  { id: 1, label: "Highlight", value: "Highlight" },
  { id: 2, label: "Cat", value: "Cat" },
  { id: 3, label: "Inspiration", value: "Inspiration" },
  { id: 4, label: "General", value: "General" },
];

// แปลงวันที่ ISO 8601 จาก API เป็นรูปแบบเช่น 11 September 2024
function formatPostDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// สร้าง Query Parameters สำหรับดึงบทความทีละหน้า
function buildPostsParams(category, page) {
  const params = {
    page,
    limit: POSTS_PER_PAGE,
  };

  // Highlight แสดงทุกหมวด หมวดอื่นส่ง Parameter category ไปที่ API
  if (category !== "Highlight") {
    params.category = category;
  }

  return params;
}

// ต่อบทความหน้าใหม่เข้ากับรายการเดิม โดยตัดโพสต์ที่ id ซ้ำออก
function appendUniquePosts(currentPosts, incomingPosts) {
  const existingIds = currentPosts.map((post) => post.id);
  const uniqueIncomingPosts = incomingPosts.filter(
    (post) => !existingIds.includes(post.id),
  );

  return [...currentPosts, ...uniqueIncomingPosts];
}

// ช่องค้นหาบทความ พร้อมไอคอนแว่นขยาย และรายการผลลัพธ์จาก Server
function SearchField({
  className = "",
  inputClassName = "",
  value,
  onChange,
  results,
}) {
  const shouldShowDropdown = value.trim() !== "" && results.length > 0;

  return (
    <div className={`relative ${className}`}>
      <Input
        type="text"
        placeholder="Search"
        aria-label="Search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClassName || "h-14"} w-full rounded-xl border-[#DAD6D1] bg-white pr-12 pl-4 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E] shadow-none placeholder:text-[#75716B] focus-visible:border-[#75716B] focus-visible:ring-0 md:text-[16px]`}
      />
      <Search
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-[#75716B]"
        strokeWidth={1.75}
        aria-hidden="true"
      />

      {shouldShowDropdown ? (
        <ul className="absolute z-20 mt-2 max-h-[320px] w-full overflow-y-auto rounded-xl bg-white py-2 shadow-lg">
          {results.map((post) => (
            <li key={post.id}>
              <Link
                to={`/post/${post.id}`}
                className="block px-4 py-3 font-['Poppins'] text-[16px] leading-[24px] text-[#75716B] hover:bg-[#EFEEEC] hover:text-[#26231E]"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function ArticleSection() {
  const [selectedCategory, setSelectedCategory] = useState("Highlight");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [articlesMinHeight, setArticlesMinHeight] = useState(0);
  const articlesAreaRef = useRef(null);
  const requestIdRef = useRef(0);

  // เปลี่ยนหมวดแล้วเคลียร์การ์ดทันที โชว์ Loading และกันความสูงไว้ไม่ให้หน้าเด้ง
  const handleCategoryChange = (category) => {
    if (category === selectedCategory) {
      return;
    }

    const currentHeight = articlesAreaRef.current?.offsetHeight ?? 0;

    if (currentHeight > 0) {
      setArticlesMinHeight(currentHeight);
    }

    requestIdRef.current += 1;
    setSelectedCategory(category);
    setPosts([]);
    setPage(1);
    setHasMore(false);
    setIsLoading(true);
    setIsLoadingMore(false);
  };

  // ดึงบทความหน้าแรกจาก API เมื่อเปิดหน้า หรือเมื่อเปลี่ยนหมวดหมู่
  useEffect(() => {
    let isCancelled = false;
    const requestId = requestIdRef.current;

    const fetchPosts = async () => {
      try {
        const response = await axios.get(POSTS_API_URL, {
          params: buildPostsParams(selectedCategory, 1),
        });

        if (!isCancelled && requestId === requestIdRef.current) {
          setPosts(response.data.posts);
          setPage(response.data.currentPage);
          setHasMore(Boolean(response.data.nextPage));
        }
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        if (!isCancelled && requestId === requestIdRef.current) {
          setIsLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      isCancelled = true;
    };
  }, [selectedCategory]);

  // พิมพ์ค้นหาแล้วขอผลจาก Server ด้วย keyword ไม่กรองจากบทความที่โหลดมาแล้ว
  useEffect(() => {
    const keyword = searchQuery.trim();

    if (!keyword) {
      setSearchResults([]);
      return;
    }

    let isCancelled = false;

    const fetchSearchResults = async () => {
      try {
        const response = await axios.get(POSTS_API_URL, {
          params: { keyword },
        });

        if (!isCancelled) {
          setSearchResults(response.data.posts);
        }
      } catch (error) {
        console.error("Failed to search posts:", error);
      }
    };

    fetchSearchResults();

    return () => {
      isCancelled = true;
    };
  }, [searchQuery]);

  // กด View more แล้วโหลดอีก 6 รายการ มาต่อท้ายของเดิม
  const handleViewMore = async () => {
    if (isLoading || isLoadingMore || !hasMore) {
      return;
    }

    const requestId = requestIdRef.current;
    const nextPage = page + 1;

    setIsLoadingMore(true);

    try {
      const response = await axios.get(POSTS_API_URL, {
        params: buildPostsParams(selectedCategory, nextPage),
      });

      if (requestId !== requestIdRef.current) {
        return;
      }

      setPosts((currentPosts) =>
        appendUniquePosts(currentPosts, response.data.posts),
      );
      setPage(response.data.currentPage);
      setHasMore(Boolean(response.data.nextPage));
    } catch (error) {
      console.error("Failed to fetch more posts:", error);
    } finally {
      if (requestId === requestIdRef.current) {
        setIsLoadingMore(false);
      }
    }
  };

  return (
    <section className="w-full bg-[#F9F8F6]">
      <div className="mx-auto max-w-[1440px] px-6 pt-2 pb-10 lg:px-[120px] lg:pb-[60px]">
        {/* หัวข้อส่วนบทความ */}
        <h2 className="font-['Poppins'] text-[32px] leading-[40px] font-semibold tracking-normal text-[#26231E] lg:text-[24px] lg:leading-[32px]">
          Latest articles
        </h2>

        {/* ตัวกรองบนมือถือ: ค้นหา + ดรอปดาวน์หมวดหมู่ */}
        <div className="-mx-6 mt-6 flex flex-col gap-6 bg-[#EFEEEC] px-6 py-6 lg:hidden">
          <SearchField
            value={searchQuery}
            onChange={setSearchQuery}
            results={searchResults}
          />

          {/* ดรอปดาวน์เลือกหมวดหมู่ */}
          <div className="flex flex-col gap-2">
            <span className="font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#75716B]">
              Category
            </span>
            <Select
              value={selectedCategory}
              onValueChange={handleCategoryChange}
              items={categoryItems}
            >
              <SelectTrigger className="h-14! w-full rounded-xl border-[#DAD6D1] bg-white px-4 font-['Poppins'] text-[16px] font-medium text-[#43403B] shadow-none focus-visible:ring-0 [&_svg]:text-[#26231E]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categoryItems.map(({ id, label, value }) => (
                  <SelectItem key={id} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* ตัวกรองบนเดสก์ท็อป: ปุ่มหมวดหมู่ + ช่องค้นหา */}
        <div className="mt-6 hidden items-center justify-between gap-6 rounded-[16px] bg-[#EFEEEC] px-3 py-3 lg:flex">
          {/* ปุ่มหมวดหมู่ ไฮไลต์ปุ่มที่เลือกอยู่ */}
          <div className="flex items-center gap-1">
            {categoryItems.map(({ id, label, value }) => {
              const isActive = selectedCategory === value;

              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(value)}
                  className={
                    isActive
                      ? "cursor-pointer rounded-[8px] bg-[#DAD6D1] px-4 py-2 font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E]"
                      : "cursor-pointer rounded-[8px] px-4 py-2 font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#75716B] hover:bg-[#E5E3DF] hover:text-[#26231E]"
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>

          <SearchField
            className="w-[320px] shrink-0"
            inputClassName="h-12"
            value={searchQuery}
            onChange={setSearchQuery}
            results={searchResults}
          />
        </div>

        {/* กริดการ์ดบทความ จากข้อมูลที่ดึงมาจาก Server */}
        <div
          ref={articlesAreaRef}
          className="mt-10"
          style={
            isLoading && articlesMinHeight > 0
              ? { minHeight: articlesMinHeight }
              : undefined
          }
        >
          {isLoading ? (
            <p className="font-['Poppins'] text-[16px] leading-[24px] text-[#75716B]">
              Loading...
            </p>
          ) : posts.length === 0 ? (
            <p className="font-['Poppins'] text-[16px] leading-[24px] text-[#75716B]">
              No articles found.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-x-6 lg:gap-y-12">
                {posts.map((post) => (
                  <BlogCard
                    key={post.id}
                    id={post.id}
                    image={post.image}
                    category={post.category}
                    title={post.title}
                    description={post.description}
                    author={post.author}
                    date={formatPostDate(post.date)}
                  />
                ))}
              </div>

              {isLoadingMore ? (
                <p className="mt-10 text-center font-['Poppins'] text-[16px] leading-[24px] text-[#75716B]">
                  Loading...
                </p>
              ) : hasMore ? (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={handleViewMore}
                    className="cursor-pointer font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E] underline underline-offset-4"
                  >
                    View more
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default ArticleSection;
