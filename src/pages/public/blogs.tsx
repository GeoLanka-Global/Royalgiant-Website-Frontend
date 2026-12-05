import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Search } from "lucide-react";
import { blogService } from "../../services/mockService";
import type { Blog } from "../../types";
import { BlogCards, CtaBand, PageIntro, SectionTitle } from "./_shared";

export function Blogs() {
  const [items, setItems] = useState<Blog[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  useEffect(() => {
    void blogService.getPublished().then(setItems);
  }, []);
  const categoriesList = ["All", ...new Set(items.map((b) => b.category))];
  const filtered = items.filter(
    (b) =>
      (category === "All" || b.category === category) &&
      `${b.title} ${b.shortDescription}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <PageIntro
        eyebrow="Insights & guides"
        title="Practical reading for a big decision."
        copy="Admission explainers, student life, and planning notes for Sri Lankan students considering Georgia."
      />
      <section className="container-custom py-12">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-auto">
            {categoriesList.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`shrink-0 rounded-md px-3 py-2 text-sm capitalize ${category === c ? "bg-navy text-white" : "border border-border text-text-secondary"}`}
              >
                {c.replace("-", " ")}
              </button>
            ))}
          </div>
          <label className="relative md:w-72">
            <Search
              size={16}
              className="absolute left-3 top-3 text-text-secondary"
            />
            <input
              className="form-input pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
            />
          </label>
        </div>
        <BlogCards items={filtered} />
      </section>
      <CtaBand />
    </>
  );
}

function articleText(content: string) {
  return content
    .replace(/<\/(p|h[1-6]|li)>/gi, "\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export function BlogDetail() {
  const { slug = "" } = useParams();
  const [item, setItem] = useState<Blog>();
  const [related, setRelated] = useState<Blog[]>([]);
  useEffect(() => {
    void Promise.all([
      blogService.getBySlug(slug),
      blogService.getPublished(),
    ]).then(([blog, blogs]) => {
      setItem(blog);
      setRelated(blogs.filter((b) => b.slug !== slug).slice(0, 2));
    });
  }, [slug]);
  if (!item)
    return (
      <PageIntro
        eyebrow="Article"
        title="Article not found"
        copy="This article may have moved."
      />
    );
  return (
    <>
      <PageIntro
        eyebrow={`${item.category.replace("-", " ")} · ${item.author}`}
        title={item.title}
        copy={item.shortDescription}
        image={item.coverImageUrl}
      />
      <article className="container-custom max-w-3xl py-14">
        <p className="text-sm text-text-secondary">
          {item.publishedAt
            ? new Date(item.publishedAt).toLocaleDateString()
            : "Study guide"}
        </p>
        <div className="mt-7 whitespace-pre-line text-base leading-8 text-text-main">
          {articleText(item.content)}
        </div>
        <p className="mt-8 rounded-md bg-[#f5f8fc] p-4 text-sm leading-6 text-text-secondary">
          Always verify current admissions, visa, fee, and degree-recognition
          information directly with the relevant institution or authority.
        </p>
      </article>
      <section className="bg-[#f5f8fc]">
        <div className="container-custom py-12">
          <SectionTitle eyebrow="Keep exploring" title="Related guides" />
          <BlogCards items={related} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
