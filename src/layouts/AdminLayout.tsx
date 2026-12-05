import { Outlet, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import AdminSidebar from "../components/layout/AdminSidebar";
import AdminTopBar from "../components/layout/AdminTopBar";

export default function AdminLayout({ children }: { children?: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen bg-[#f5f7fa] lg:grid lg:grid-cols-[250px_1fr]">
      <AdminSidebar />
      <div className="min-w-0">
        <AdminTopBar pathname={pathname} />
        <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 lg:px-9">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
