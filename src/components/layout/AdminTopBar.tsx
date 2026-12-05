import { Bell, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const pageNames: Record<string, string> = {
  dashboard: "Dashboard",
  programs: "Programs",
  blogs: "Blog articles",
  updates: "Announcements",
  universities: "Universities",
  courses: "Courses",
  inquiries: "Inquiries",
  settings: "Settings",
};
export default function AdminTopBar({ pathname }: { pathname: string }) {
  const { user } = useAuth();
  const leaf = pathname.split("/").filter(Boolean).at(-1) || "dashboard";
  const title =
    leaf === "create" || leaf === "edit"
      ? "Edit content"
      : pageNames[leaf] || pageNames[pathname.split("/")[2]] || "Workspace";
  return (
    <header className="hidden h-[72px] items-center justify-between border-b border-border bg-white px-7 lg:flex">
      <div>
        <p className="text-xs text-text-secondary">
          Georgia Education Agency / Workspace
        </p>
        <h1 className="mt-1 text-lg font-bold text-navy">{title}</h1>
      </div>
      <div className="flex items-center gap-5">
        <Link
          to="/"
          target="_blank"
          className="flex items-center gap-2 text-sm text-text-secondary hover:text-navy"
        >
          View website <ExternalLink size={15} />
        </Link>
        <span className="h-7 w-px bg-border" />
        <button
          type="button"
          aria-label="Notifications"
          className="text-text-secondary"
        >
          <Bell size={18} />
        </button>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-[#eaf2f8] text-sm font-bold text-navy">
          {user?.name?.slice(0, 1) || "A"}
        </div>
      </div>
    </header>
  );
}
