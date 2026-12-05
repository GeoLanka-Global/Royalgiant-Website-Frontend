import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../contexts/AuthContext";
import { primary } from "./_shared";

export function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<{ email: string; password: string }>({
    defaultValues: { email: "admin@georgiaedu.lk", password: "Demo@1234" },
  });
  useEffect(() => {
    if (isAuthenticated) navigate("/admin/dashboard", { replace: true });
  }, [isAuthenticated, navigate]);
  const submit = async (data: { email: string; password: string }) => {
    try {
      await login(data.email, data.password);
      navigate("/admin/dashboard", { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to sign in");
    }
  };
  return (
    <main className="grid min-h-screen bg-[#f5f7fa] lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1400&fit=crop)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/90 to-[#173d57]" />
        <Link to="/" className="relative text-lg font-bold">
          Geo Lanka Global
        </Link>
        <div className="relative max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Agency workspace
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight">
            Good guidance begins with a clear view.
          </h1>
          <p className="mt-4 leading-7 text-white/65">
            Manage student inquiries, program information, and the resources
            families rely on.
          </p>
        </div>
        <p className="relative text-xs text-white/45">
          Internal administration · Demo environment
        </p>
      </section>
      <section className="flex items-center justify-center px-5 py-12">
        <form onSubmit={handleSubmit(submit)} className="w-full max-w-md">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#927033]">
            Secure sign in
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy">Welcome back</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Sign in to manage your consultancy workspace.
          </p>
          <div className="mt-8 rounded-md border border-[#e6d5aa] bg-[#fbf7ed] p-4 text-sm text-[#705926]">
            <strong className="block">Demo credentials</strong>
            <span>admin@georgiaedu.lk · Demo@1234</span>
          </div>
          <label className="form-label mt-6">
            Email
            <input
              className="form-input mt-2"
              type="email"
              {...register("email", { required: "Email is required." })}
            />
            {errors.email && (
              <small className="form-error">{errors.email.message}</small>
            )}
          </label>
          <label className="form-label mt-4">
            Password
            <input
              className="form-input mt-2"
              type="password"
              {...register("password", { required: "Password is required." })}
            />
            {errors.password && (
              <small className="form-error">{errors.password.message}</small>
            )}
          </label>
          <button className={`${primary} mt-6 w-full`} disabled={isSubmitting}>
            {isSubmitting ? "Signing in…" : "Sign in"} <ArrowRight size={16} />
          </button>
          <Link
            to="/"
            className="mt-5 block text-center text-sm text-text-secondary"
          >
            ← Return to public website
          </Link>
        </form>
      </section>
    </main>
  );
}
