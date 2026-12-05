import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import type { Blog, Course, University } from "../../types";

export const heroImage =
  "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=2000&h=1200&fit=crop";

export const button =
  "inline-flex items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-gold-light";

export function PageIntro({
  eyebrow,
  title,
  copy,
  image,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${image || heroImage})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
      <div className="container-custom relative py-16 md:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-white/75">
          {copy}
        </p>
      </div>
    </section>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#927033]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-navy">
        {title}
      </h2>
      {copy && <p className="mt-3 leading-7 text-text-secondary">{copy}</p>}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="bg-[#eaf2f8]">
      <div className="container-custom flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#927033]">
            Your next step starts here
          </p>
          <h2 className="mt-2 text-2xl font-bold text-navy">
            Get a clear plan for studying in Georgia.
          </h2>
        </div>
        <Link to="/contact" className={button}>
          Book a consultation <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

export function UniversityCards({ items }: { items: University[] }) {
  if (!items.length)
    return (
      <p className="py-10 text-text-secondary">
        No universities match those filters yet.
      </p>
    );
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.id}
          to={`/universities/${item.slug}`}
          className="group overflow-hidden rounded-lg border border-border bg-white transition hover:-translate-y-1 hover:shadow-card-hover"
        >
          <img
            src={item.coverImageUrl || heroImage}
            alt=""
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
            <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[#927033]">
              <MapPin size={13} />
              {item.city}, Georgia
            </p>
            <h3 className="mt-2 text-lg font-bold text-navy">{item.name}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-text-secondary">
              {item.shortDescription}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
              Explore university{" "}
              <ArrowRight
                size={15}
                className="transition group-hover:translate-x-1"
              />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function CourseCards({ items }: { items: Course[] }) {
  if (!items.length)
    return (
      <p className="py-10 text-text-secondary">
        No courses match those filters yet.
      </p>
    );
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.id}
          to={`/courses/${item.slug}`}
          className="group overflow-hidden rounded-lg border border-border bg-white"
        >
          <img
            src={item.imageUrl || heroImage}
            alt=""
            className="h-44 w-full object-cover"
          />
          <div className="p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#927033]">
              {item.category} · {item.duration}
            </p>
            <h3 className="mt-2 text-xl font-bold text-navy">{item.name}</h3>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-text-secondary">
              {item.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
              Program details{" "}
              <ArrowRight
                size={15}
                className="transition group-hover:translate-x-1"
              />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function BlogCards({ items }: { items: Blog[] }) {
  if (!items.length)
    return <p className="py-10 text-text-secondary">No articles found.</p>;
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.id}
          to={`/blogs/${item.slug}`}
          className="group overflow-hidden rounded-lg border border-border bg-white"
        >
          <img
            src={item.coverImageUrl || heroImage}
            alt=""
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#927033]">
              {item.category.replace("-", " ")} ·{" "}
              {item.publishedAt
                ? new Date(item.publishedAt).toLocaleDateString()
                : "Study guide"}
            </p>
            <h3 className="mt-2 text-lg font-bold leading-snug text-navy">
              {item.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-text-secondary">
              {item.shortDescription}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
              Read article{" "}
              <ArrowRight
                size={15}
                className="transition group-hover:translate-x-1"
              />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
