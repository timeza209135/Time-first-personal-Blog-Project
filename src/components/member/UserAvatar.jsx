import { User } from "lucide-react";

// แสดงรูปโปรไฟล์ ถ้ายังไม่มีรูปให้ใช้รูป default
function UserAvatar({ src, name, className = "size-10" }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name || "Profile"}
        className={`${className} rounded-full object-cover`}
      />
    );
  }

  return (
    <div
      aria-label={name || "Default profile"}
      className={`${className} flex items-center justify-center rounded-full bg-[#DAD6D1] text-[#75716B]`}
    >
      <User className="size-1/2" strokeWidth={1.75} />
    </div>
  );
}

export default UserAvatar;
