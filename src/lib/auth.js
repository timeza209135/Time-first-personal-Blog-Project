const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// อีเมลจำลองสำหรับโชว์ error ว่ามีผู้ใช้นี้แล้ว โดยไม่บันทึกข้อมูลจริง
const TAKEN_EMAIL = "moodeng.cute@gmail.com";
const MOCK_AUTHOR_EMAIL = "thompson.p@gmail.com";
const MOCK_AUTHOR_AVATAR =
  "https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg";

function adminProfileKey(email) {
  return `blog-admin-profile-v1:${email.trim().toLowerCase()}`;
}

function adminPasswordKey(email) {
  return `blog-admin-password-v1:${email.trim().toLowerCase()}`;
}

async function deriveMockPasswordVerifier(password, salt) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 600_000 },
    key,
    256,
  );
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}

export function isEmailTaken(email) {
  return email.trim().toLowerCase() === TAKEN_EMAIL;
}

// จำลองการเข้าสู่ระบบจากรูปแบบข้อมูล ไม่ได้ตรวจกับบัญชีที่บันทึกไว้
export function isMockLoginValid(email, password) {
  return EMAIL_PATTERN.test(email.trim()) && password.length >= 8;
}

// สร้างโปรไฟล์จำลองหลังล็อกอิน เพื่อใช้ในหน้า Member Management
export function createMockUser(email, password) {
  const trimmedEmail = email.trim();
  const isMoodeng = trimmedEmail.toLowerCase() === TAKEN_EMAIL;
  const localPart = trimmedEmail.split("@")[0];

  return {
    name: isMoodeng ? "Moodeng ja" : localPart,
    username: isMoodeng ? "moodeng.cute" : localPart,
    email: trimmedEmail,
    password,
    avatar: "",
  };
}

export function loadMockAdminProfile(email) {
  const trimmedEmail = email.trim();
  const username = trimmedEmail.split("@")[0];
  const isAuthor = trimmedEmail.toLowerCase() === MOCK_AUTHOR_EMAIL;
  const defaults = {
    name: isAuthor ? "Thompson P." : username,
    username: isAuthor ? "thompson" : username,
    avatar: isAuthor ? MOCK_AUTHOR_AVATAR : "",
    bio: isAuthor ? "Pet enthusiast and freelance writer sharing insights on cats and animal care." : "",
  };
  let saved;

  try {
    saved = JSON.parse(localStorage.getItem(adminProfileKey(trimmedEmail)));
  } catch {
    // The mock profile can still be viewed when storage is unavailable.
  }

  return {
    ...Object.fromEntries(
      Object.entries(defaults).map(([field, value]) => [
        field,
        typeof saved?.[field] === "string" ? saved[field] : value,
      ]),
    ),
    email: trimmedEmail,
  };
}

export function saveMockAdminProfile({ email, name, username, avatar, bio }) {
  try {
    localStorage.setItem(adminProfileKey(email), JSON.stringify({ name, username, avatar, bio }));
    return true;
  } catch {
    return false;
  }
}

export async function verifyMockAdminPassword(email, password) {
  const stored = localStorage.getItem(adminPasswordKey(email));
  // Accounts without a changed password still use the original mock login.
  if (stored === null) return true;

  const { salt, verifier } = JSON.parse(stored);
  const saltBytes = Uint8Array.from(atob(salt), (character) => character.charCodeAt(0));
  return (await deriveMockPasswordVerifier(password, saltBytes)) === verifier;
}

export async function saveMockAdminPassword(email, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const verifier = await deriveMockPasswordVerifier(password, salt);
  localStorage.setItem(adminPasswordKey(email), JSON.stringify({
    salt: btoa(String.fromCharCode(...salt)),
    verifier,
  }));
}
