import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  GraduationCap,
  MessageSquare,
  Plus,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  dashboardService,
  inquiryService,
} from "../../services/mockService";
import type { Inquiry } from "../../types";
import { panel, primary } from "./_shared";

export function Dashboard() {
  const [stats, setStats] = useState({
    totalBlogs: 0,
    publishedBlogs: 0,
    draftBlogs: 0,
    totalUniversities: 0,
    totalCourses: 0,
    newInquiries: 0,
    totalInquiries: 0,
  });
  const [trend, setTrend] = useState<{ month: string; inquiries: number }[]>(
    [],
  );
  const [recent, setRecent] = useState<Inquiry[]>([]);
  useEffect(() => {
    void Promise.all([
      dashboardService.getStats(),
      dashboardService.getInquiryTrend(),
      inquiryService.getAll(),
    ]).then(([s, t, i]) => {
      setStats(s);
      setTrend(t);
      setRecent(i.slice(0, 5));
    });
  }, []);
  const tiles = [
    {
      label: "New inquiries",
      value: stats.newInquiries,
      icon: MessageSquare,
      color: "bg-[#eaf2f8]",
    },
    {
      label: "Universities",
      value: stats.totalUniversities,
      icon: Building2,
      color: "bg-[#f5f0e5]",
    },
    {
      label: "Study programs",
      value: stats.totalCourses,
      icon: GraduationCap,
      color: "bg-[#e8f4ee]",
    },
    {
      label: "Published guides",
      value: stats.publishedBlogs,
      icon: BookOpen,
      color: "bg-[#f7ecea]",
    },
  ];
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-text-secondary">
            Monday, November 23, 2026
          </p>
          <h2 className="mt-1 text-2xl font-bold text-navy">
            Workspace overview
          </h2>
        </div>
        <Link to="/admin/inquiries" className={primary}>
          Review inquiries <ArrowRight size={16} />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map(({ label, value, icon: Icon, color }) => (
          <div className={`${panel} p-5`} key={label}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">{label}</span>
              <span
                className={`grid h-9 w-9 place-items-center rounded-md ${color}`}
              >
                <Icon size={18} className="text-navy" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-navy">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <section className={`${panel} p-5`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-navy">Inquiry activity</h3>
              <p className="mt-1 text-xs text-text-secondary">
                Recent monthly trend
              </p>
            </div>
            <BarChart3 size={18} className="text-text-secondary" />
          </div>
          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="inquiryFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d6ad60" stopOpacity={0.35} />
                    <stop
                      offset="100%"
                      stopColor="#d6ad60"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e8edf2" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#68788A" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#68788A" }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="inquiries"
                  stroke="#102A43"
                  strokeWidth={2}
                  fill="url(#inquiryFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className={`${panel} p-5`}>
          <h3 className="font-bold text-navy">Recent inquiries</h3>
          <div className="mt-4 divide-y divide-border">
            {recent.map((i) => (
              <div key={i.id} className="py-3">
                <div className="flex justify-between gap-3">
                  <strong className="text-sm text-navy">{i.fullName}</strong>
                  <span className="text-xs text-text-secondary">
                    {new Date(i.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-1 text-xs text-text-secondary">
                  {i.interestedCourse}
                </p>
              </div>
            ))}
          </div>
          <Link
            to="/admin/inquiries"
            className="mt-3 inline-block text-sm font-semibold text-navy"
          >
            View all inquiries →
          </Link>
        </section>
      </div>
      <div className="mt-5">
        <h3 className="mb-3 text-sm font-bold text-navy">Quick actions</h3>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["Write a blog post", "/admin/blogs/create"],
            ["Add a university", "/admin/universities/create"],
            ["Create a course", "/admin/courses/create"],
            ["Post an update", "/admin/updates/create"],
          ].map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className={`${panel} flex items-center justify-between p-4 text-sm font-semibold text-navy hover:border-navy`}
            >
              <span className="flex items-center gap-2">
                <Plus size={16} />
                {label}
              </span>
              <ArrowRight size={15} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
