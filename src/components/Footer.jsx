import { Link } from "react-router-dom";
import { CircleUser, Mail } from "lucide-react";
import githubIcon from "../assets/github-icon.svg";

// สไตล์ปุ่มไอคอนกลม
const iconLinkClass =
  "w-7 h-7 rounded-full bg-[#3a3a3a] text-white flex items-center justify-center hover:bg-black hover:-translate-y-0.5 transition duration-200";

function Footer() {
  return (
    <footer className="bg-[#EFEEEC] border-t border-[#e2e2e0] py-10 px-[8%] flex flex-col sm:flex-row justify-between items-center gap-5">
      {/* ช่องทางติดต่อ */}
      <div className="flex items-center gap-4">
        <span className="font-['Poppins'] font-medium text-[16px] leading-[24px] tracking-normal text-[#43403B]">
          Get in touch
        </span>
        <div className="flex items-center gap-3">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/chayuti-thalangdee-862b70453"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={iconLinkClass}
          >
            <CircleUser className="w-3.5 h-3.5" strokeWidth={2} />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/timeza209135"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={iconLinkClass}
          >
            <img src={githubIcon} alt="" className="w-3.5 h-3.5 invert" />
          </a>

          {/* อีเมล */}
          <a href="mailto:timeza209135@gmail.com" aria-label="Google" className={iconLinkClass}>
            <Mail className="w-3.5 h-3.5" strokeWidth={2} />
          </a>
        </div>
      </div>

      {/* ลิงก์กลับหน้าแรก */}
      <div>
        <Link
          to="/"
          className="font-['Poppins'] font-medium text-[16px] leading-[24px] tracking-normal underline decoration-solid text-[#26231E] hover:opacity-80 transition duration-200"
        >
          Home page
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
