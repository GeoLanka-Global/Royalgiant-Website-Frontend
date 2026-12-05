import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { universityService } from "../../services/mockService";
import type { University } from "../../types";
import { button, CtaBand, PageIntro, SectionTitle, UniversityCards } from "./_shared";

export function Universities() {
  const [items, setItems] = useState<University[]>([]);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All cities");
  useEffect(() => {
    void universityService.getPublished().then(setItems);
  }, []);
  const filtered = items.filter(
    (u) =>
      `${u.name} ${u.city} ${u.programs.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (city === "All cities" || u.city === city),
  );
  return (
    <>
      <PageIntro
        eyebrow="University directory"
        title="Find a campus that fits your direction."
        copy="Compare institutions and explore the programs they offer. Always confirm current admissions and recognition requirements directly."
      />
      <section className="container-custom py-12">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-3 text-text-secondary"
            />
            <input
              className="form-input pl-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search universities or programs"
            />
          </label>
          <select
            className="form-select sm:w-48"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option>All cities</option>
            {[...new Set(items.map((u) => u.city))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <UniversityCards items={filtered} />
      </section>
      <CtaBand />
    </>
  );
}

export function UniversityDetail() {
  const { slug = "" } = useParams();
  const [item, setItem] = useState<University>();
  useEffect(() => {
    void universityService.getBySlug(slug).then(setItem);
  }, [slug]);
  if (!item)
    return (
      <PageIntro
        eyebrow="University profile"
        title="University profile not found"
        copy="This university may have moved or is not currently published."
      />
    );
  return (
    <>
      <PageIntro
        eyebrow={`${item.city}, ${item.country}`}
        title={item.name}
        copy={item.shortDescription}
        image={item.coverImageUrl}
      />
      <section className="container-custom grid gap-10 py-14 lg:grid-cols-[1fr_320px]">
        <article>
          <SectionTitle eyebrow="Overview" title="A closer look" />
          <p className="whitespace-pre-line leading-8 text-text-secondary">
            {item.fullDescription}
          </p>
          <h2 className="mt-10 text-2xl font-bold text-navy">
            Programs to explore
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {item.programs.map((program) => (
              <span
                key={program}
                className="rounded-md border border-border px-3 py-2 text-sm text-text-main"
              >
                {program}
              </span>
            ))}
          </div>
          <h2 className="mt-10 text-2xl font-bold text-navy">
            Admission notes
          </h2>
          <p className="mt-3 leading-7 text-text-secondary">
            {item.admissionInfo}
          </p>
          <p className="mt-3 leading-7 text-text-secondary">
            {item.applicationRequirements}
          </p>
        </article>
        <aside className="h-fit rounded-lg bg-[#f5f8fc] p-6">
          <h2 className="text-lg font-bold text-navy">Plan your application</h2>
          <p className="mt-2 text-sm leading-6 text-text-secondary">
            Get help checking program fit, required documents, and current fees.
          </p>
          <Link to="/contact" className={`${button} mt-5 w-full`}>
            Ask about this university <ArrowRight size={16} />
          </Link>
          {item.officialWebsite && (
            <a
              href={item.officialWebsite}
              target="_blank"
              rel="noreferrer"
              className="mt-4 block text-center text-sm font-semibold text-navy underline"
            >
              Visit official website
            </a>
          )}
        </aside>
      </section>
      <CtaBand />
    </>
  );
}
