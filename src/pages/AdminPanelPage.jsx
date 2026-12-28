import { Link } from "react-router-dom";

const members = [
  {
    name: "Moodeng ja",
    username: "moodeng.cute",
    email: "moodeng.cute@gmail.com",
    role: "Member",
  },
  {
    name: "Admin hh",
    username: "admin.hh",
    email: "admin@hh.blog",
    role: "Admin",
  },
];

// หน้า Admin panel สำหรับดูรายชื่อสมาชิกจำลอง
function AdminPanelPage() {
  return (
    <main className="bg-[#F9F8F6] px-6 py-10 lg:px-[120px] lg:py-12">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="font-['Poppins'] text-[24px] leading-[32px] font-semibold text-[#26231E]">
            Admin panel
          </h1>
          <Link
            to="/profile"
            className="font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E] underline underline-offset-2"
          >
            Back to profile
          </Link>
        </div>

        <div className="mt-6 overflow-x-auto rounded-[16px] bg-[#EFEEEC]">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-[#DAD6D1]">
                <th className="px-6 py-4 font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]">
                  Name
                </th>
                <th className="px-6 py-4 font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]">
                  Username
                </th>
                <th className="px-6 py-4 font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]">
                  Email
                </th>
                <th className="px-6 py-4 font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]">
                  Role
                </th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.email} className="border-b border-[#DAD6D1] last:border-b-0">
                  <td className="px-6 py-4 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E]">
                    {member.name}
                  </td>
                  <td className="px-6 py-4 font-['Poppins'] text-[16px] leading-[24px] text-[#43403B]">
                    {member.username}
                  </td>
                  <td className="px-6 py-4 font-['Poppins'] text-[16px] leading-[24px] text-[#43403B]">
                    {member.email}
                  </td>
                  <td className="px-6 py-4 font-['Poppins'] text-[16px] leading-[24px] text-[#43403B]">
                    {member.role}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

export default AdminPanelPage;
