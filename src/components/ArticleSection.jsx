import { useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import BlogCard from "@/components/BlogCard";
import { blogPosts } from "@/data/blogPosts";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// รายการหมวดหมู่สำหรับตัวกรอง
const categoryItems = [
  { id: 1, label: "Highlight", value: "Highlight" },
  { id: 2, label: "Cat", value: "Cat" },
  { id: 3, label: "Inspiration", value: "Inspiration" },
  { id: 4, label: "General", value: "General" },
];

// ช่องค้นหาบทความ พร้อมไอคอนแว่นขยาย
function SearchField({ className = "", inputClassName = "" }) {
  return (
    <div className={`relative ${className}`}>
      <Input
        type="text"
        placeholder="Search"
        aria-label="Search"
        className={cn(
          "h-14 w-full rounded-xl border-[#DAD6D1] bg-white pr-12 pl-4 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E] shadow-none placeholder:text-[#75716B] focus-visible:border-[#75716B] focus-visible:ring-0 md:text-[16px]",
          inputClassName
        )}
      />
      <Search
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-[#75716B]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </div>
  );
}

function ArticleSection() {
  const [selectedCategory, setSelectedCategory] = useState("Highlight");

  // Highlight แสดงบทความทั้งหมด ส่วนหมวดอื่นกรองตาม category ของโพสต์
  const filteredPosts =
    selectedCategory === "Highlight"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <section className="w-full bg-[#F9F8F6]">
      <div className="mx-auto max-w-[1440px] px-6 pt-2 pb-10 lg:px-[120px] lg:pb-[60px]">
        {/* หัวข้อส่วนบทความ */}
        <h2 className="font-['Poppins'] text-[32px] leading-[40px] font-semibold tracking-normal text-[#26231E] lg:text-[24px] lg:leading-[32px]">
          Latest articles
        </h2>

        {/* ตัวกรองบนมือถือ: ค้นหา + ดรอปดาวน์หมวดหมู่ */}
        <div className="-mx-6 mt-6 flex flex-col gap-6 bg-[#EFEEEC] px-6 py-6 lg:hidden">
          <SearchField />

          {/* ดรอปดาวน์เลือกหมวดหมู่ */}
          <div className="flex flex-col gap-2">
            <span className="font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#75716B]">
              Category
            </span>
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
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
                  onClick={() => setSelectedCategory(value)}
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

          <SearchField className="w-[320px] shrink-0" inputClassName="h-12" />
        </div>

        {/* กริดการ์ดบทความ เรียงจากข้อมูล blogPosts */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-x-6 lg:gap-y-12">
          {filteredPosts.map((post) => (
            <BlogCard
              key={post.id}
              image={post.image}
              category={post.category}
              title={post.title}
              description={post.description}
              author={post.author}
              date={post.date}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ArticleSection;
