export const ARTICLE_MANAGEMENT_PATH = "/admin/article-management";
export const CATEGORY_MANAGEMENT_PATH = "/admin/category-management";
export const ADMIN_PROFILE_PATH = "/admin/profile";
export const ADMIN_NOTIFICATION_PATH = "/admin/notification";
export const ADMIN_RESET_PASSWORD_PATH = "/admin/reset-password";

export function sortCategories(categories) {
  return [...categories].sort((a, b) => a.name.localeCompare(b.name));
}

export const primaryButtonClass =
  "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#26231E] px-5 font-admin text-[16px] leading-[24px] font-medium whitespace-nowrap text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:px-10";

export const secondaryButtonClass =
  "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#75716B] bg-white px-5 font-admin text-[16px] leading-[24px] font-medium whitespace-nowrap text-[#26231E] hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-60 sm:px-10";

export const labelClass =
  "block text-[16px] leading-[24px] font-medium text-[#75716B]";

export const fieldClass =
  "mt-1 h-12 rounded-lg border-[#DAD6D1] bg-white px-4 text-[16px] leading-[24px] text-[#26231E] shadow-none placeholder:text-[#75716B] focus-visible:border-[#75716B] focus-visible:ring-0 md:text-[16px]";

export const textareaClass =
  "mt-1 block w-full resize-y rounded-lg border border-[#DAD6D1] bg-white px-4 py-3 text-[16px] leading-[24px] text-[#26231E] outline-none placeholder:text-[#75716B] focus:border-[#75716B]";
