import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search } from "lucide-react";
import { courseService } from "../../services/mockService";
import type { Course } from "../../types";
import { button, CourseCards, CtaBand, PageIntro, SectionTitle } from "./_shared";

const categories = ["All", "medicine", "dentistry", "it", "business", "engineering"];

export function Courses() {
  const [items, setItems] = useState<Course[]>([]);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  useEffect(() => {
    void courseService.getPublished().then(setItems);
  }, []);
  const filtered = items.filter(
    (c) =>
      (category === "All" || c.category === category) &&
      `${c.name} ${c.description}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageIntro
        eyebrow="Programs"
        title="Choose a field. Then compare the details."
        copy="Explore popular study areas in Georgia and review program duration, entry requirements, and university options."
      />
      <section className="container-custom py-12">
        <label className="relative mb-5 block max-w-lg">
          <Search
            size={17}
            className="absolute left-3 top-3 text-text-secondary"
          />
          <input
            className="form-input pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs"
          />
        </label>
        <div className="mb-8 flex gap-2 overflow-auto pb-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`shrink-0 rounded-md px-4 py-2 text-sm font-medium capitalize ${category.toLowerCase() === c ? "bg-navy text-white" : "border border-border text-text-secondary hover:text-navy"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <CourseCards items={filtered} />
      </section>
      <CtaBand />
    </>
  );
}

export function CourseDetail() {
  const { slug = "" } = useParams();
  const [item, setItem] = useState<Course>();
  useEffect(() => {
    void courseService.getBySlug(slug).then(setItem);
  }, [slug]);
  if (!item)
    return (
      <PageIntro
        eyebrow="Program profile"
        title="Program not found"
        copy="This course may have moved or is not currently published."
      />
    );
  return (
    <>
      <PageIntro
        eyebrow={`${item.category} · ${item.duration}`}
        title={item.name}
        copy={item.description}
        image={item.imageUrl}
      />
      <section className="container-custom grid gap-10 py-14 lg:grid-cols-[1fr_340px]">
        <article>
          <SectionTitle
            eyebrow="Program overview"
            title="What to know before applying"
          />
          <h2 className="font-bold text-navy">Typical entry requirements</h2>
          <p className="mt-3 leading-7 text-text-secondary">
            {item.admissionRequirements}
          </p>
          <h2 className="mt-8 font-bold text-navy">
            Universities offering this program
          </h2>
          <div className="mt-3 divide-y divide-border">
            {item.universityFees.map((fee) => (
              <div
                key={fee.id}
                className="flex flex-wrap justify-between gap-3 py-4 text-sm"
              >
                <span className="font-medium text-navy">
                  {fee.universityName}
                </span>
                <span className="text-text-secondary">
                  {fee.duration} · Fee information by request
                </span>
              </div>
            ))}
          </div>
        </article>
        <aside className="rounded-lg bg-[#f5f8fc] p-6">
          <p className="text-xs font-bold uppercase tracking-wide text-[#927033]">
            Next step
          </p>
          <h2 className="mt-2 text-xl font-bold text-navy">
            Discuss your options
          </h2>
          <p className="mt-3 text-sm leading-6 text-text-secondary">
            Program and fee details can change. Ask our team to help you verify
            current information.
          </p>
          <Link to="/contact" className={`${button} mt-5 w-full`}>
            Request guidance
          </Link>
        </aside>
      </section>
      <CtaBand />
    </>
  );
}
