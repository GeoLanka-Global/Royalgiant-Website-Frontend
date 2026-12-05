import React from "react";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

// ─── Layouts ───────────────────────────────────────────────
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

// ─── Public Pages ──────────────────────────────────────────
const Home = lazy(() =>
  import("./pages/public/index").then((module) => ({ default: module.Home })),
);
const About = lazy(() =>
  import("./pages/public/about").then((module) => ({ default: module.About })),
);
const StudyInGeorgia = lazy(() =>
  import("./pages/public/study").then((module) => ({
    default: module.StudyInGeorgia,
  })),
);
const Universities = lazy(() =>
  import("./pages/public/universities").then((module) => ({ default: module.Universities })),
);
const UniversityDetail = lazy(() =>
  import("./pages/public/universities").then((module) => ({
    default: module.UniversityDetail,
  })),
);
const Courses = lazy(() =>
  import("./pages/public/courses").then((module) => ({ default: module.Courses })),
);
const CourseDetail = lazy(() =>
  import("./pages/public/courses").then((module) => ({ default: module.CourseDetail })),
);
const Fees = lazy(() =>
  import("./pages/public/fees").then((module) => ({ default: module.Fees })),
);
const PublicBlogs = lazy(() =>
  import("./pages/public/blogs").then((module) => ({ default: module.Blogs })),
);
const BlogDetail = lazy(() =>
  import("./pages/public/blogs").then((module) => ({ default: module.BlogDetail })),
);
const Contact = lazy(() =>
  import("./pages/public/contact").then((module) => ({ default: module.Contact })),
);

// ─── Admin Pages ───────────────────────────────────────────
const Login = lazy(() =>
  import("./pages/admin/login").then((module) => ({ default: module.Login })),
);
const Dashboard = lazy(() =>
  import("./pages/admin/index").then((module) => ({ default: module.Dashboard })),
);
const AdminBlogs = lazy(() =>
  import("./pages/admin/blogs").then((module) => ({ default: module.Blogs })),
);
const BlogEditor = lazy(() =>
  import("./pages/admin/blogs").then((module) => ({ default: module.BlogEditor })),
);
const Updates = lazy(() =>
  import("./pages/admin/updates").then((module) => ({ default: module.Updates })),
);
const UpdateEditor = lazy(() =>
  import("./pages/admin/updates").then((module) => ({ default: module.UpdateEditor })),
);
const AdminUniversities = lazy(() =>
  import("./pages/admin/universities").then((module) => ({ default: module.Universities })),
);
const UniversityEditor = lazy(() =>
  import("./pages/admin/universities").then((module) => ({
    default: module.UniversityEditor,
  })),
);
const AdminCourses = lazy(() =>
  import("./pages/admin/courses").then((module) => ({ default: module.Courses })),
);
const CourseEditor = lazy(() =>
  import("./pages/admin/courses").then((module) => ({ default: module.CourseEditor })),
);
const AdminPrograms = lazy(() =>
  import("./pages/admin/programs").then((module) => ({ default: module.Programs })),
);
const ProgramEditor = lazy(() =>
  import("./pages/admin/programs").then((module) => ({ default: module.ProgramEditor })),
);
const Inquiries = lazy(() =>
  import("./pages/admin/inquiries").then((module) => ({ default: module.Inquiries })),
);
const Settings = lazy(() =>
  import("./pages/admin/settings").then((module) => ({ default: module.Settings })),
);

// ─── 404 Page ──────────────────────────────────────────────
function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="text-center">
        <h1 className="text-8xl font-display font-bold text-navy mb-4">404</h1>
        <p className="text-xl text-text-secondary mb-8">Page not found</p>
        <a href="/" className="btn-primary">
          Go Home
        </a>
      </div>
    </div>
  );
}

// ─── Protected Route Guard ─────────────────────────────────
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-navy border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminLayout>{children}</AdminLayout>;
}

// ─── App Routes ────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      {/* ── Public Routes ─────────────────────────── */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/study-in-georgia" element={<StudyInGeorgia />} />
        <Route path="/universities" element={<Universities />} />
        <Route path="/universities/:slug" element={<UniversityDetail />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<CourseDetail />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/blogs" element={<PublicBlogs />} />
        <Route path="/blogs/:slug" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* ── Admin Login (no layout) ────────────────── */}
      <Route path="/admin/login" element={<Login />} />

      {/* ── Protected Admin Routes ─────────────────── */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/blogs"
        element={
          <ProtectedRoute>
            <AdminBlogs />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/blogs/create"
        element={
          <ProtectedRoute>
            <BlogEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/blogs/:id/edit"
        element={
          <ProtectedRoute>
            <BlogEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/updates"
        element={
          <ProtectedRoute>
            <Updates />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/updates/create"
        element={
          <ProtectedRoute>
            <UpdateEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/updates/:id/edit"
        element={
          <ProtectedRoute>
            <UpdateEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/universities"
        element={
          <ProtectedRoute>
            <AdminUniversities />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/universities/create"
        element={
          <ProtectedRoute>
            <UniversityEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/universities/:id/edit"
        element={
          <ProtectedRoute>
            <UniversityEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/courses"
        element={
          <ProtectedRoute>
            <AdminCourses />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/courses/create"
        element={
          <ProtectedRoute>
            <CourseEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/courses/:id/edit"
        element={
          <ProtectedRoute>
            <CourseEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/programs"
        element={
          <ProtectedRoute>
            <AdminPrograms />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/programs/create"
        element={
          <ProtectedRoute>
            <ProgramEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/programs/:id/edit"
        element={
          <ProtectedRoute>
            <ProgramEditor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/inquiries"
        element={
          <ProtectedRoute>
            <Inquiries />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* ── Redirect /admin → /admin/dashboard ───── */}
      <Route
        path="/admin"
        element={<Navigate to="/admin/dashboard" replace />}
      />

      {/* ── 404 ───────────────────────────────────── */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

// ─── Root App ──────────────────────────────────────────────
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense
          fallback={
            <div
              className="min-h-[40vh] bg-surface"
              aria-label="Loading page"
            />
          }
        >
          <AppRoutes />
        </Suspense>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#102A43",
              color: "#fff",
              borderRadius: "8px",
              fontSize: "14px",
            },
            success: {
              iconTheme: { primary: "#D6AD60", secondary: "#102A43" },
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
