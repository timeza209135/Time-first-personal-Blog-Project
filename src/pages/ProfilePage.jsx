import { useRef, useState } from "react";
import { toast } from "sonner";
import MemberLayout from "@/components/member/MemberLayout";
import UserAvatar from "@/components/member/UserAvatar";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";

const fieldClassName =
  "mt-1 h-12 rounded-lg border-[#DAD6D1] bg-white px-4 font-['Poppins'] text-[16px] leading-[24px] text-[#26231E] shadow-none placeholder:text-[#75716B] focus-visible:border-[#75716B] focus-visible:ring-0 md:text-[16px]";

function ProfilePage() {
  const { currentUser, updateProfile } = useAuth();
  const fileInputRef = useRef(null);
  const [name, setName] = useState(currentUser.name);
  const [username, setUsername] = useState(currentUser.username);
  const [avatar, setAvatar] = useState(currentUser.avatar);

  // เลือกไฟล์รูป แล้วแสดงตัวอย่างก่อนกด Save
  const handleUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setAvatar(String(reader.result || ""));
    };
    reader.readAsDataURL(file);
  };

  // บันทึกโปรไฟล์ แล้วแจ้งผลด้วย toast
  const handleSubmit = (event) => {
    event.preventDefault();

    updateProfile({
      name: name.trim() || currentUser.name,
      username: username.trim() || currentUser.username,
      avatar,
    });

    toast.success("Saved profile", {
      description: "Your profile has been successfully updated",
      icon: null,
      classNames: {
        toast: "!bg-[#12B76A] !text-white !border-none",
        title: "!text-white !font-semibold",
        description: "!text-white",
        closeButton: "!bg-[#12B76A] !text-white !border-white/40",
      },
    });
  };

  return (
    <MemberLayout title="Profile">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[560px] rounded-[16px] bg-[#EFEEEC] px-6 py-8 sm:px-8"
      >
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <UserAvatar src={avatar} name={name} className="size-24" />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full border border-[#DAD6D1] bg-white px-8 font-['Poppins'] text-[16px] leading-[24px] font-medium text-[#26231E] hover:bg-stone-100"
          >
            Upload profile picture
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-5">
          <div>
            <label
              htmlFor="profile-name"
              className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]"
            >
              Name
            </label>
            <Input
              id="profile-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={fieldClassName}
            />
          </div>

          <div>
            <label
              htmlFor="profile-username"
              className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]"
            >
              Username
            </label>
            <Input
              id="profile-username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className={fieldClassName}
            />
          </div>

          <div>
            <label
              htmlFor="profile-email"
              className="font-['Poppins'] text-[14px] leading-[22px] font-medium text-[#75716B]"
            >
              Email
            </label>
            <Input
              id="profile-email"
              value={currentUser.email}
              disabled
              className={`${fieldClassName} bg-[#EFEEEC] text-[#B3B0AB] disabled:opacity-100`}
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-8 inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#26231E] px-10 font-['Poppins'] text-[16px] leading-[24px] font-medium text-white hover:opacity-90"
        >
          Save
        </button>
      </form>
    </MemberLayout>
  );
}

export default ProfilePage;
