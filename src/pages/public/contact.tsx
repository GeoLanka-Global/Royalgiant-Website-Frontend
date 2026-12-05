import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
} from "lucide-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { inquiryService } from "../../services/mockService";
import { company } from "../../data/mockData/company";
import type { ContactFormData } from "../../types";
import { button, PageIntro, SectionTitle } from "./_shared";

export function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({ defaultValues: { country: "Sri Lanka" } });
  const submit = async (data: ContactFormData) => {
    await inquiryService.create({
      ...data,
      preferredUniversity: data.preferredUniversity || "",
    });
    toast.success("Thanks. Your inquiry has been received.");
  };
  return (
    <>
      <PageIntro
        eyebrow="Talk with our team"
        title="Start with a conversation, not a commitment."
        copy="Tell us what you are considering. An advisor will help you understand the next practical step."
      />
      <section className="container-custom grid gap-12 py-14 lg:grid-cols-[0.8fr_1.2fr]">
        <aside>
          <SectionTitle
            eyebrow="Get in touch"
            title="We're here to help you plan."
          />
          <div className="space-y-5 text-sm text-text-secondary">
            <p className="font-bold text-navy">{company.name}</p>
            <a
              className="flex gap-3"
              href={`https://maps.google.com/?q=${encodeURIComponent(company.address)}`}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={18} className="shrink-0 text-[#927033]" />
              {company.address}
            </a>
            <a className="flex gap-3" href={`mailto:${company.email}`}>
              <Mail size={18} className="shrink-0 text-[#927033]" />
              {company.email}
            </a>
            <a className="flex gap-3" href={`tel:${company.mobile}`}>
              <Smartphone size={18} className="shrink-0 text-[#927033]" />
              Mobile: {company.mobile}
            </a>
            <p className="flex gap-3">
              <Phone size={18} className="shrink-0 text-[#927033]" />
              <span>
                WhatsApp / Hotline:{" "}
                {company.hotlines.map((n, i) => (
                  <span key={n}>
                    {i > 0 && " | "}
                    <a href={`tel:${n}`}>{n}</a>
                  </span>
                ))}
              </span>
            </p>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy-deep"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>
          <div className="mt-8 rounded-lg bg-[#f5f8fc] p-5">
            <h3 className="font-bold text-navy">A note on guidance</h3>
            <p className="mt-2 text-sm leading-6 text-text-secondary">
              We provide application support, not guarantees of admission, visa
              approval, or professional recognition. We'll help you identify
              what to verify and where.
            </p>
          </div>
        </aside>
        <form
          onSubmit={handleSubmit(submit)}
          className="grid gap-4 sm:grid-cols-2"
        >
          <label className="form-label">
            Full name
            <input
              className="form-input mt-2"
              {...register("fullName", { required: "Please enter your name." })}
            />
            {errors.fullName && (
              <small className="form-error">{errors.fullName.message}</small>
            )}
          </label>
          <label className="form-label">
            Email
            <input
              type="email"
              className="form-input mt-2"
              {...register("email", { required: "Please enter your email." })}
            />
            {errors.email && (
              <small className="form-error">{errors.email.message}</small>
            )}
          </label>
          <label className="form-label">
            Phone / WhatsApp
            <input
              className="form-input mt-2"
              {...register("phone", {
                required: "Please enter a contact number.",
              })}
            />
            {errors.phone && (
              <small className="form-error">{errors.phone.message}</small>
            )}
          </label>
          <label className="form-label">
            Country
            <input
              className="form-input mt-2"
              {...register("country", { required: true })}
            />
          </label>
          <label className="form-label">
            Interested course
            <select
              className="form-select mt-2"
              {...register("interestedCourse", {
                required: "Please select a course.",
              })}
            >
              <option value="">Select a program</option>
              {[
                "Medicine (MD)",
                "Dentistry",
                "IT & Computer Science",
                "Business & Management",
                "Engineering",
                "Other",
              ].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
            {errors.interestedCourse && (
              <small className="form-error">
                {errors.interestedCourse.message}
              </small>
            )}
          </label>
          <label className="form-label">
            Preferred university
            <input
              className="form-input mt-2"
              {...register("preferredUniversity")}
            />
          </label>
          <label className="form-label sm:col-span-2">
            How can we help?
            <textarea
              rows={5}
              className="form-textarea mt-2"
              {...register("message", {
                required: "Please share a little about your plans.",
              })}
            />
            {errors.message && (
              <small className="form-error">{errors.message.message}</small>
            )}
          </label>
          <button
            disabled={isSubmitting}
            className={`${button} sm:col-span-2 sm:justify-self-start`}
          >
            {isSubmitting ? "Sending…" : "Send inquiry"}{" "}
            <ArrowRight size={16} />
          </button>
        </form>
      </section>
    </>
  );
}