import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  blogService,
  universityService,
  updateService,
} from "../../services/mockService";
import type {
  Blog,
  University,
  Update,
  UpdateCategory,
} from "../../types";

export const panel = "rounded-lg border border-border bg-white";
export const primary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-secondary disabled:opacity-50";
export const statuses = ["new", "contacted", "follow-up", "completed"];

// ─── Resource List ──────────────────────────────────────────

type ResourceKind = "blogs" | "updates" | "universities";
export const resourceMeta: Record<
  ResourceKind,
  { label: string; singular: string; create: string }
> = {
  blogs: {
    label: "Blog articles",
    singular: "article",
    create: "/admin/blogs/create",
  },
  updates: {
    label: "Announcements",
    singular: "announcement",
    create: "/admin/updates/create",
  },
  universities: {
    label: "Universities",
    singular: "university",
    create: "/admin/universities/create",
  },
};

async function getResource(
  kind: ResourceKind,
): Promise<Array<Blog | Update | University>> {
  if (kind === "blogs") return blogService.getAll();
  if (kind === "updates") return updateService.getAll();
  return universityService.getAll();
}
async function deleteResource(kind: ResourceKind, id: string) {
  if (kind === "blogs") return blogService.delete(id);
  if (kind === "updates") return updateService.delete(id);
  return universityService.delete(id);
}

export function ResourceList({ kind }: { kind: ResourceKind }) {
  const [items, setItems] = useState<Array<Blog | Update | University>>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const load = () => {
    void getResource(kind).then(setItems);
  };
  useEffect(load, [kind]);
  const meta = resourceMeta[kind];
  const filtered = items.filter((item) => {
    const name = "title" in item ? item.title : "name" in item ? item.name : "";
    return (
      `${name} ${"slug" in item ? item.slug : ""}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (status === "all" || item.status === status)
    );
  });
  const remove = async (id: string) => {
    if (!window.confirm(`Delete this ${meta.singular}? This cannot be undone.`))
      return;
    await deleteResource(kind, id);
    toast.success(`${meta.singular} deleted`);
    load();
  };
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-text-secondary">Content library</p>
          <h2 className="mt-1 text-2xl font-bold text-navy">{meta.label}</h2>
        </div>
        <Link to={meta.create} className={primary}>
          <Plus size={16} />
          Add {meta.singular}
        </Link>
      </div>
      <div className={`${panel} overflow-hidden`}>
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row">
          <label className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-3 text-text-secondary"
            />
            <input
              className="form-input py-2 pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${meta.label.toLowerCase()}`}
            />
          </label>
          <select
            className="form-select py-2 sm:w-44"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left">
            <thead className="bg-[#f7f9fb]">
              <tr>
                <th className="table-th">Title</th>
                <th className="table-th">Type</th>
                <th className="table-th">Status</th>
                <th className="table-th">Updated</th>
                <th className="table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const name = "title" in item ? item.title : item.name;
                return (
                  <tr key={item.id} className="border-t border-border">
                    <td className="table-td">
                      <strong className="font-semibold text-navy">
                        {name}
                      </strong>
                      <span className="block text-xs text-text-secondary">
                        /{item.slug}
                      </span>
                    </td>
                    <td className="table-td capitalize">
                      {"category" in item
                        ? item.category.replace("-", " ")
                        : "Program"}
                    </td>
                    <td className="table-td">
                      <span
                        className={`rounded px-2 py-1 text-xs font-semibold ${item.status === "published" ? "bg-[#e8f4ee] text-[#26734d]" : "bg-[#f5f0e5] text-[#80652e]"}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="table-td">
                      {new Date(item.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="table-td text-right">
                      <Link
                        to={`/admin/${kind}/${item.id}/edit`}
                        className="mr-4 text-sm font-semibold text-navy"
                      >
                        Edit
                      </Link>
                      <button
                        aria-label={`Delete ${name}`}
                        onClick={() => void remove(item.id)}
                        className="text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="p-8 text-center text-sm text-text-secondary">
              No matching {meta.label.toLowerCase()}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Content Editor ─────────────────────────────────────────

type EditorKind = "blogs" | "updates" | "universities";
type EditorValues = Record<string, string>;

const fieldSets: Record<
  EditorKind,
  Array<{
    name: string;
    label: string;
    type?: string;
    area?: boolean;
    required?: boolean;
    options?: string[];
  }>
> = {
  blogs: [
    { name: "title", label: "Article title", required: true },
    { name: "slug", label: "URL slug", required: true },
    {
      name: "category",
      label: "Category",
      options: [
        "general",
        "admission",
        "student-life",
        "universities",
        "scholarships",
        "visa",
        "news",
      ],
    },
    { name: "author", label: "Author", required: true },
    { name: "coverImageUrl", label: "Cover image URL" },
    { name: "shortDescription", label: "Excerpt", area: true, required: true },
    { name: "content", label: "Article content", area: true, required: true },
  ],
  updates: [
    { name: "title", label: "Announcement title", required: true },
    { name: "slug", label: "URL slug", required: true },
    {
      name: "category",
      label: "Category",
      options: [
        "admission",
        "scholarship",
        "deadline",
        "announcement",
        "general",
      ],
    },
    { name: "coverImageUrl", label: "Cover image URL" },
    { name: "description", label: "Summary", area: true, required: true },
    { name: "content", label: "Full content", area: true, required: true },
  ],
  universities: [
    { name: "name", label: "University name", required: true },
    { name: "slug", label: "URL slug", required: true },
    { name: "city", label: "City", required: true },
    { name: "officialWebsite", label: "Official website" },
    { name: "coverImageUrl", label: "Cover image URL" },
    { name: "programs", label: "Programs (separate with commas)", area: true },
    {
      name: "shortDescription",
      label: "Short description",
      area: true,
      required: true,
    },
    { name: "fullDescription", label: "Full description", area: true },
    { name: "admissionInfo", label: "Admission information", area: true },
    {
      name: "applicationRequirements",
      label: "Application requirements",
      area: true,
    },
  ],
};

const defaults: Record<EditorKind, EditorValues> = {
  blogs: {
    title: "",
    slug: "",
    category: "general",
    author: "Georgia Education Agency",
    coverImageUrl: "",
    shortDescription: "",
    content: "",
    status: "draft",
  },
  updates: {
    title: "",
    slug: "",
    category: "general",
    coverImageUrl: "",
    description: "",
    content: "",
    status: "draft",
  },
  universities: {
    name: "",
    slug: "",
    city: "Tbilisi",
    officialWebsite: "",
    coverImageUrl: "",
    programs: "",
    shortDescription: "",
    fullDescription: "",
    admissionInfo: "",
    applicationRequirements: "",
    status: "draft",
  },
};

async function loadEditor(kind: EditorKind, id: string) {
  if (kind === "blogs") return blogService.getById(id);
  if (kind === "updates") return updateService.getById(id);
  return universityService.getById(id);
}

export function ContentEditor({ kind }: { kind: EditorKind }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [values, setValues] = useState<EditorValues>(defaults[kind]);
  const [loading, setLoading] = useState(Boolean(id));
  const meta = resourceMeta[kind];
  useEffect(() => {
    if (!id) return;
    void loadEditor(kind, id).then((item) => {
      if (!item) {
        toast.error("Record not found");
        navigate(`/admin/${kind}`);
        return;
      }
      const normalized = {
        ...defaults[kind],
        ...item,
        programs: "programs" in item ? item.programs.join(", ") : "",
      } as Record<string, unknown>;
      setValues(
        Object.fromEntries(
          Object.entries(normalized).map(([k, v]) => [k, String(v ?? "")]),
        ),
      );
      setLoading(false);
    });
  }, [id, kind, navigate]);
  const setField = (name: string, value: string) =>
    setValues((current) => ({ ...current, [name]: value }));
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const now = new Date().toISOString();
    const status: "published" | "draft" =
      values.status === "published" ? "published" : "draft";
    const common = {
      slug: values.slug.trim(),
      status,
      coverImageUrl: values.coverImageUrl || undefined,
    };
    if (kind === "blogs") {
      const data: Omit<Blog, "id" | "createdAt" | "updatedAt"> = {
        ...common,
        title: values.title.trim(),
        category: values.category as Blog["category"],
        author: values.author.trim(),
        shortDescription: values.shortDescription.trim(),
        content: values.content,
        publishedAt: status === "published" ? now : undefined,
      };
      if (id) await blogService.update(id, data);
      else await blogService.create(data);
    }
    if (kind === "updates") {
      const data: Omit<Update, "id" | "createdAt" | "updatedAt"> = {
        ...common,
        title: values.title.trim(),
        category: values.category as UpdateCategory,
        description: values.description.trim(),
        content: values.content,
      };
      if (id) await updateService.update(id, data);
      else await updateService.create(data);
    }
    if (kind === "universities") {
      const data: Omit<University, "id" | "createdAt" | "updatedAt"> = {
        ...common,
        name: values.name.trim(),
        country: "Georgia",
        city: values.city.trim(),
        shortDescription: values.shortDescription.trim(),
        fullDescription: values.fullDescription,
        programs: values.programs
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        officialWebsite: values.officialWebsite || undefined,
        admissionInfo: values.admissionInfo,
        applicationRequirements: values.applicationRequirements,
        featured: false,
      };
      if (id) await universityService.update(id, data);
      else await universityService.create(data);
    }
    toast.success(
      `${meta.singular[0].toUpperCase()}${meta.singular.slice(1)} ${id ? "updated" : "created"}`,
    );
    navigate(`/admin/${kind}`);
  };
  if (loading)
    return <p className="text-sm text-text-secondary">Loading record…</p>;
  return (
    <form onSubmit={(e) => void submit(e)} className="mx-auto max-w-4xl">
      <button
        type="button"
        onClick={() => navigate(`/admin/${kind}`)}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-text-secondary"
      >
        <ArrowLeft size={16} />
        Back to {meta.label}
      </button>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-text-secondary">
            {id ? "Update existing" : "Create new"} content
          </p>
          <h2 className="mt-1 text-2xl font-bold text-navy">
            {id ? "Edit" : "New"} {meta.singular}
          </h2>
        </div>
        <div className="flex gap-2">
          <select
            aria-label="Publication status"
            className="form-select py-2"
            value={values.status}
            onChange={(e) => setField("status", e.target.value)}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <button className={primary}>
            <CheckCircle2 size={16} />
            Save {values.status === "published" ? "and publish" : "draft"}
          </button>
        </div>
      </div>
      <div className={`${panel} grid gap-5 p-5 sm:grid-cols-2`}>
        {fieldSets[kind].map((field) => (
          <label
            key={field.name}
            className={`form-label ${field.area ? "sm:col-span-2" : ""}`}
          >
            {field.label}
            {field.options ? (
              <select
                required={field.required}
                className="form-select mt-2"
                value={values[field.name] || ""}
                onChange={(e) => setField(field.name, e.target.value)}
              >
                {field.options.map((o) => (
                  <option key={o} value={o}>
                    {o.replace("-", " ")}
                  </option>
                ))}
              </select>
            ) : field.area ? (
              <textarea
                required={field.required}
                rows={
                  field.name === "content" ||
                  field.name.includes("Description") ||
                  field.name === "description"
                    ? 7
                    : 4
                }
                className="form-textarea mt-2"
                value={values[field.name] || ""}
                onChange={(e) => setField(field.name, e.target.value)}
              />
            ) : (
              <input
                required={field.required}
                type={field.type || "text"}
                className="form-input mt-2"
                value={values[field.name] || ""}
                onChange={(e) => {
                  setField(field.name, e.target.value);
                  if (field.name === "title" || field.name === "name")
                    setField(
                      "slug",
                      e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, ""),
                    );
                }}
              />
            )}
          </label>
        ))}
      </div>
      <p className="mt-3 text-xs leading-5 text-text-secondary">
        Content is stored in this demo session through the mock service. Public
        program details and fees should be independently verified before
        publishing.
      </p>
    </form>
  );
}

// Re-export ArrowRight for pages that need it
export { ArrowRight };
