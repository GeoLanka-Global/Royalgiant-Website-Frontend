import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  BookOpen,
  Building2,
  ChevronRight,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Settings,
  GraduationCap,
  Megaphone,
  X,
} from "lucide-react";

const navigation = [
  {
    title: "Workspace",
    items: [
      { label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
      { label: "Inquiries", to: "/admin/inquiries", icon: MessageSquare },
    ],
  },
  {
    title: "Content",
    items: [
      { label: "Programs", to: "/admin/programs", icon: GraduationCap },
      { label: "Courses", to: "/admin/courses", icon: GraduationCap },
      { label: "Universities", to: "/admin/universities", icon: Building2 },
      { label: "Blog articles", to: "/admin/blogs", icon: BookOpen },
      { label: "Announcements", to: "/admin/updates", icon: Megaphone },
    ],
  },
  {
    title: "Configuration",
    items: [{ label: "Settings", to: "/admin/settings", icon: Settings }],
  },
];

export default function AdminSidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between bg-navy px-4 text-white lg:hidden">
        <Link to="/admin/dashboard" className="font-semibold">
          GEOLANKA <span className="font-normal text-white/55">/ Admin</span>
        </Link>
        <button
          type="button"
          aria-label="Toggle admin navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <aside
        className={`${open ? "block" : "hidden"} fixed inset-x-0 top-14 z-30 max-h-[calc(100vh-3.5rem)] overflow-auto bg-navy px-4 pb-5 text-white lg:sticky lg:top-0 lg:block lg:h-screen lg:max-h-none lg:px-5 lg:py-6`}
      >
        <Link
          to="/admin/dashboard"
          onClick={() => setOpen(false)}
          className="hidden items-center gap-3 px-2 lg:flex"
        >
          <span className="grid h-10 w-10 place-items-center rounded-md bg-gold font-bold text-navy">
            G
          </span>
          <span className="leading-tight">
            <strong className="block">GEOLANKA</strong>
            <small className="text-xs text-white/55">Content management</small>
          </span>
        </Link>
        <nav className="mt-5 space-y-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                {group.title}
              </p>
              <div className="space-y-1">
                {group.items.map(({ label, to, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition ${isActive ? "bg-gold font-semibold text-navy" : "text-white/70 hover:bg-white/10 hover:text-white"}`
                    }
                  >
                    <Icon size={17} />
                    {label}
                    <ChevronRight size={14} className="ml-auto opacity-50" />
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="mt-10 border-t border-white/10 px-3 pt-5">
          <Link to="/" className="text-xs text-white/55 hover:text-white">
            ← View public website
          </Link>
        </div>
      </aside>
    </>
  );
}
