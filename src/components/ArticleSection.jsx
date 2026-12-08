import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categoryItems = [
  { id: 1, label: "Highlight", value: "Highlight" },
  { id: 2, label: "Cat", value: "Cat" },
  { id: 3, label: "Inspiration", value: "Inspiration" },
  { id: 4, label: "General", value: "General" },
];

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
  return (
    <section className="w-full bg-[#F9F8F6]">
      <div className="mx-auto max-w-[1440px] px-6 pt-2 pb-10 lg:px-[120px] lg:pb-[60px]">
        <h2 className="font-['Poppins'] text-[32px] leading-[40px] font-semibold tracking-normal text-[#26231E] lg:text-[24px] lg:leading-[32px]">
          Latest articles
        </h2>

        <div className="-mx-6 mt-6 flex flex-col gap-6 bg-[#EFEEEC] px-6 py-6 lg:hidden">
          <SearchField />

          <div className="flex flex-col gap-2">
            <span className="font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#75716B]">
              Category
            </span>
            <Select defaultValue="Highlight" items={categoryItems}>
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

        <div className="mt-6 hidden items-center justify-between gap-6 rounded-[16px] bg-[#EFEEEC] px-3 py-3 lg:flex">
          <div className="flex items-center gap-1">
            {categoryItems.map(({ id, label }) => {
              const isActive = label === "Highlight";

              return (
                <span
                  key={id}
                  className={
                    isActive
                      ? "rounded-[8px] bg-[#DAD6D1] px-4 py-2 font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E]"
                      : "px-4 py-2 font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#75716B]"
                  }
                >
                  {label}
                </span>
              );
            })}
          </div>

          <SearchField className="w-[320px] shrink-0" inputClassName="h-12" />
        </div>
      </div>
    </section>
  );
}

export default ArticleSection;
