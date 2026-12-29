// รายการแจ้งเตือนจำลอง สำหรับแสดงบน Navbar
export const mockNotifications = [
  {
    id: 1,
    title: "New comment",
    message: "มีคนแสดงความคิดเห็นในบทความของคุณ",
    time: "2 hours ago",
    postId: 1,
  },
  {
    id: 2,
    title: "New like",
    message: "มีคนกดไลค์บทความที่คุณสนใจ",
    time: "Yesterday",
    postId: 2,
  },
  {
    id: 3,
    title: "Welcome",
    message: "ยินดีต้อนรับสู่ hh. คุณสามารถแก้ไขโปรไฟล์ได้แล้ว",
    time: "3 days ago",
    postId: null,
  },
];

export const mockAdminNotifications = [
  {
    id: "admin-comment-1",
    actor: "Jacob Lash",
    action: "commented on",
    comment: "I loved this article! It really explains why my cat is so independent yet loving. The purring section was super interesting.",
    time: "4 hours ago",
    postId: 2,
  },
  {
    id: "admin-like-1",
    actor: "Jacob Lash",
    action: "liked",
    time: "4 hours ago",
    postId: 2,
  },
];
