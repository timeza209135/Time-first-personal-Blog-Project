import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const location = useLocation();

  // เมื่อเปลี่ยนหน้า หรือกดลิงก์หน้าเดิม ให้เลื่อนกลับขึ้นบนสุด
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

export default ScrollToTop;
