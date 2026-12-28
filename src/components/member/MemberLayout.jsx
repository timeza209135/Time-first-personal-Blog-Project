import { NavLink } from "react-router-dom";
import { RotateCcw, User } from "lucide-react";
import UserAvatar from "@/components/member/UserAvatar";
import { useAuth } from "@/hooks/useAuth";

const menuItems = [
  { to: "/profile", label: "Profile", icon: User },
  { to: "/reset-password", label: "Reset password", icon: RotateCcw },
];

// โครงหน้าสมาชิก มีชื่อผู้ใช้ เมนูด้านข้าง และหัวข้อหน้า
function MemberLayout({ title, children }) {
  const { currentUser } = useAuth();

  return (
    <main className="bg-[#F9F8F6] px-6 py-10 lg:px-[120px] lg:py-12">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 lg:flex-row lg:gap-16">
        <aside className="w-full shrink-0 lg:w-[220px]">
          <div className="flex items-center gap-3">
            <UserAvatar
              src={currentUser.avatar}
              name={currentUser.name}
              className="size-12"
            />
            <p className="font-['Poppins'] text-[20px] leading-[28px] font-medium text-[#75716B]">
              {currentUser.name}
            </p>
          </div>

          <nav className="mt-8 flex flex-col gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-2 py-2 font-['Poppins'] text-[16px] leading-[24px] ${
                      isActive
                        ? "font-medium text-[#26231E]"
                        : "text-[#75716B] hover:text-[#26231E]"
                    }`
                  }
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </aside>

        <section className="min-w-0 flex-1">
          <h1 className="font-['Poppins'] text-[24px] leading-[32px] font-semibold text-[#26231E]">
            {title}
          </h1>
          <div className="mt-6">{children}</div>
        </section>
      </div>
    </main>
  );
}

export default MemberLayout;
