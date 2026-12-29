import { useEffect, useRef, useState } from "react";
import AdminPage from "@/components/admin/AdminPage";
import { showAdminError, showAdminSuccess } from "@/components/admin/adminToast";
import UserAvatar from "@/components/member/UserAvatar";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import {
  fieldClass,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
  textareaClass,
} from "@/lib/admin";

const BIO_MAX_LENGTH = 120;
const PROFILE_FORM_ID = "admin-profile-form";

function AdminProfilePage() {
  const { adminProfile, updateAdminProfile } = useAuth();
  const [draft, setDraft] = useState(adminProfile);
  const [isReadingAvatar, setIsReadingAvatar] = useState(false);
  const fileInputRef = useRef(null);
  const readerRef = useRef(null);

  useEffect(() => () => readerRef.current?.abort(), []);

  const changeField = (field, value) => {
    setDraft((previous) => ({ ...previous, [field]: value }));
  };

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showAdminError("Could not upload picture", "Please choose an image file.");
      return;
    }

    const reader = new FileReader();
    readerRef.current = reader;
    setIsReadingAvatar(true);
    reader.onload = () => changeField("avatar", reader.result);
    reader.onerror = () => {
      showAdminError("Could not upload picture", "Try choosing the image again.");
    };
    reader.onloadend = () => {
      readerRef.current = null;
      if (reader.error?.name !== "AbortError") setIsReadingAvatar(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (readerRef.current) return;

    const nextProfile = { ...draft, name: draft.name.trim(), username: draft.username.trim() };
    if (!nextProfile.name || !nextProfile.username) {
      showAdminError("Could not save profile", "Please enter your name and username.");
      return;
    }

    if (!updateAdminProfile(nextProfile)) {
      showAdminError("Could not save profile", "Browser storage may be full or unavailable. Try a smaller picture.");
      return;
    }

    setDraft(nextProfile);
    showAdminSuccess("Saved profile", "Your profile has been successfully updated");
  };

  return (
    <AdminPage
      title="Profile"
      actions={
        <button type="submit" form={PROFILE_FORM_ID} disabled={isReadingAvatar} className={primaryButtonClass}>
          Save
        </button>
      }
    >
      <form id={PROFILE_FORM_ID} onSubmit={handleSubmit} className="space-y-7">
        <div className="flex max-w-[480px] flex-wrap items-center gap-6 border-b border-[#DAD6D1] pb-10">
          <UserAvatar src={draft.avatar} name={draft.name} className="size-24 shrink-0 sm:size-[120px]" />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            disabled={isReadingAvatar}
            onChange={handleUpload}
          />
          <button
            type="button"
            disabled={isReadingAvatar}
            onClick={() => fileInputRef.current?.click()}
            className={secondaryButtonClass}
          >
            Upload profile picture
          </button>
        </div>

        <div className="max-w-[480px]">
          <label htmlFor="admin-profile-name" className={labelClass}>Name</label>
          <Input
            id="admin-profile-name"
            autoComplete="name"
            required
            value={draft.name}
            onChange={(event) => changeField("name", event.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="max-w-[480px]">
          <label htmlFor="admin-profile-username" className={labelClass}>Username</label>
          <Input
            id="admin-profile-username"
            autoComplete="username"
            required
            value={draft.username}
            onChange={(event) => changeField("username", event.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="max-w-[480px]">
          <label htmlFor="admin-profile-email" className={labelClass}>Email</label>
          <Input id="admin-profile-email" type="email" readOnly value={adminProfile.email} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="admin-profile-bio" className={labelClass}>Bio (max 120 letters)</label>
          <textarea
            id="admin-profile-bio"
            rows={5}
            maxLength={BIO_MAX_LENGTH}
            value={draft.bio}
            onChange={(event) => changeField("bio", event.target.value)}
            className={textareaClass}
          />
        </div>
      </form>
    </AdminPage>
  );
}

export default AdminProfilePage;
