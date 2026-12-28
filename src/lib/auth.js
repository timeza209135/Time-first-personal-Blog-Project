const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// อีเมลจำลองสำหรับโชว์ error ว่ามีผู้ใช้นี้แล้ว โดยไม่บันทึกข้อมูลจริง
const TAKEN_EMAIL = "moodeng.cute@gmail.com";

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
