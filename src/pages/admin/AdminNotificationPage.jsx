import { Link } from "react-router-dom";
import AdminPage from "@/components/admin/AdminPage";
import { blogPosts } from "@/data/blogPosts";
import { mockAdminNotifications } from "@/data/notifications";

function AdminNotificationPage() {
  return (
    <AdminPage title="Notification">
      <ul className="-mt-10">
        {mockAdminNotifications.map(({ id, actor, action, comment, time, postId }) => {
          const post = blogPosts.find(({ id }) => id === postId);
          const initials = actor.split(" ").map((name) => name[0]).join("");

          return (
            <li key={id} className="flex items-start gap-3 border-b border-[#DAD6D1] py-10 sm:gap-4">
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#43403B] text-sm font-semibold text-white"
              >
                {initials}
              </span>
              <div className="min-w-0 flex-1 text-[16px] leading-[24px] break-words">
                <p className="text-[#75716B]">
                  <strong className="font-semibold text-[#43403B]">{actor}</strong>{" "}
                  {action} your article{post ? `: ${post.title}` : "."}
                </p>
                {comment && <p className="text-[#43403B]">“{comment}”</p>}
                <p className="mt-1 text-[14px] leading-[22px] text-[#A35428]">{time}</p>
              </div>
              {post && (
                <Link
                  to={`/post/${post.id}`}
                  aria-label={`View article ${actor} ${action}`}
                  className="shrink-0 text-[16px] leading-[24px] font-medium text-[#26231E] underline underline-offset-2 hover:text-[#75716B]"
                >
                  View
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </AdminPage>
  );
}

export default AdminNotificationPage;
