import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ImagePlus, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { API_BASE_URL, API_ENDPOINTS } from "../../config/apiConfig";
import apiService, { extractErrorMessage } from "../../services/apiService";

// ─── Types ──────────────────────────────────────────────────

type CourseType = "MSc" | "BSc" | "PhD";
const COURSE_TYPES: CourseType[] = ["MSc", "BSc", "PhD"];

interface ProgramOption {
  id: number;
  name: string;
}

interface Course {
  id: number;
  program_id: number;
  program_name?: string | null;
  name: string;
  image: string | null;
  description: string | null;
  course_type: CourseType;
  created_at: string | null;
  updated_at: string | null;
}

type CourseValues = {
  program_id: string;
  name: string;
  description: string;
  course_type: CourseType;
};

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

const resolveImageUrl = (image: string | null) => {
  if (!image) return null;
  if (/^https?:\/\//i.test(image)) return image;
  const origin = (API_BASE_URL || "").replace(/\/api\/?$/, "");
  return `${origin}${image.startsWith("/") ? image : `/${image}`}`;
};

// ─── API ────────────────────────────────────────────────────

const courseApi = {
  getAll: async () => {
    const res = await apiService.get<ApiResponse<Course[]>>(
      API_ENDPOINTS.courses.list,
    );
    return res.data;
  },
  getById: async (id: string) => {
    const res = await apiService.get<ApiResponse<Course>>(
      API_ENDPOINTS.courses.byId(id),
    );
    return res.data;
  },
  create: async (data: FormData) => {
    const res = await apiService.post<ApiResponse<Course>>(
      API_ENDPOINTS.courses.create,
      data,
    );
    return res.data;
  },
  update: async (id: string, data: FormData) => {
    const res = await apiService.put<ApiResponse<Course>>(
      API_ENDPOINTS.courses.update(id),
      data,
    );
    return res.data;
  },
  delete: async (id: number) => {
    await apiService.delete<ApiResponse<void>>(
      API_ENDPOINTS.courses.delete(id),
    );
  },
};

const fetchPrograms = async () => {
  const res = await apiService.get<ApiResponse<ProgramOption[]>>(
    API_ENDPOINTS.programs.list,
  );
  return res.data;
};

const errorMessage = (error: unknown) => extractErrorMessage(error);

const panel = "rounded-lg border border-border bg-white";
const primary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-secondary disabled:opacity-50";

// ─── Course List ────────────────────────────────────────────

export function Courses() {
  const [items, setItems] = useState<Course[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    courseApi
      .getAll()
      .then(setItems)
      .catch((error) => toast.error(errorMessage(error)))
      .finally(() => setLoading(false));
  }, []);

  const filtered = items.filter((item) => {
    const needle = query.toLowerCase();
    return (
      item.name.toLowerCase().includes(needle) ||
      (item.program_name ?? "").toLowerCase().includes(needle) ||
      item.course_type.toLowerCase().includes(needle)
    );
  });

  const remove = async (id: number) => {
    if (!window.confirm("Delete this course? This cannot be undone.")) return;
    try {
      await courseApi.delete(id);
      setItems((current) => current.filter((item) => item.id !== id));
      toast.success("Course deleted");
    } catch (error) {
      toast.error(errorMessage(error));
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-text-secondary">Content library</p>
          <h2 className="mt-1 text-2xl font-bold text-navy">Courses</h2>
        </div>
        <Link to="/admin/courses/create" className={primary}>
          <Plus size={16} />
          Add course
        </Link>
      </div>
      <div className={`${panel} overflow-hidden`}>
        <div className="border-b border-border p-4">
          <label className="relative block">
            <Search
              size={16}
              className="absolute left-3 top-3 text-text-secondary"
            />
            <input
              className="form-input py-2 pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses"
            />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left">
            <thead className="bg-[#f7f9fb]">
              <tr>
                <th className="table-th">Image</th>
                <th className="table-th">Name</th>
                <th className="table-th">Program</th>
                <th className="table-th">Type</th>
                <th className="table-th">Description</th>
                <th className="table-th">Updated</th>
                <th className="table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const imageUrl = resolveImageUrl(item.image);
                return (
                  <tr key={item.id} className="border-t border-border">
                    <td className="table-td">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={item.name}
                          className="h-10 w-14 rounded border border-border object-cover"
                        />
                      ) : (
                        <span className="text-xs text-text-secondary">-</span>
                      )}
                    </td>
                    <td className="table-td">
                      <strong className="font-semibold text-navy">
                        {item.name}
                      </strong>
                    </td>
                    <td className="table-td text-sm text-text-secondary">
                      {item.program_name || "-"}
                    </td>
                    <td className="table-td">
                      <span className="inline-flex rounded bg-[#f0f4f8] px-2 py-0.5 text-xs font-semibold text-navy">
                        {item.course_type}
                      </span>
                    </td>
                    <td className="table-td max-w-xs">
                      <p className="truncate text-sm text-text-secondary">
                        {item.description || "-"}
                      </p>
                    </td>
                    <td className="table-td">
                      {item.updated_at
                        ? new Date(item.updated_at).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="table-td text-right">
                      <div className="inline-flex items-center justify-end gap-3">
                        <Link
                          to={`/admin/courses/${item.id}/edit`}
                          aria-label={`Edit ${item.name}`}
                          title="Edit"
                          className="text-navy hover:text-navy-secondary"
                        >
                          <Pencil size={16} />
                        </Link>
                        <button
                          type="button"
                          aria-label={`Delete ${item.name}`}
                          title="Delete"
                          onClick={() => void remove(item.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {(loading || filtered.length === 0) && (
            <p className="p-8 text-center text-sm text-text-secondary">
              {loading ? "Loading courses…" : "No matching courses."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Course Editor ──────────────────────────────────────────

const emptyValues: CourseValues = {
  program_id: "",
  name: "",
  description: "",
  course_type: "MSc",
};

export function CourseEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [values, setValues] = useState<CourseValues>(emptyValues);
  const [programs, setPrograms] = useState<ProgramOption[]>([]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchPrograms()
      .then(setPrograms)
      .catch((error) => toast.error(errorMessage(error)));
  }, []);

  useEffect(() => {
    if (!id) return;
    courseApi
      .getById(id)
      .then((item) => {
        setValues({
          program_id: String(item.program_id),
          name: item.name,
          description: item.description ?? "",
          course_type: item.course_type,
        });
        setExistingImage(item.image);
        setLoading(false);
      })
      .catch((error) => {
        toast.error(errorMessage(error));
        navigate("/admin/courses");
      });
  }, [id, navigate]);

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(imageFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const setField = <K extends keyof CourseValues>(
    name: K,
    value: CourseValues[K],
  ) => setValues((current) => ({ ...current, [name]: value }));

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setImageFile(file);
    if (file) setRemoveImage(false);
  };

  const clearImage = () => {
    setImageFile(null);
    setExistingImage(null);
    setRemoveImage(true);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("program_id", values.program_id);
      formData.append("name", values.name);
      formData.append("description", values.description);
      formData.append("course_type", values.course_type);
      if (imageFile) {
        formData.append("image", imageFile);
      } else if (removeImage) {
        formData.append("removeImage", "true");
      }

      if (id) await courseApi.update(id, formData);
      else await courseApi.create(formData);
      toast.success(`Course ${id ? "updated" : "created"}`);
      navigate("/admin/courses");
    } catch (error) {
      toast.error(errorMessage(error));
      setSaving(false);
    }
  };

  const displayImageUrl = previewUrl ?? resolveImageUrl(existingImage);

  if (loading)
    return <p className="text-sm text-text-secondary">Loading record…</p>;

  return (
    <form onSubmit={(e) => void submit(e)} className="mx-auto max-w-4xl">
      <button
        type="button"
        onClick={() => navigate("/admin/courses")}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-text-secondary"
      >
        <ArrowLeft size={16} />
        Back to Courses
      </button>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-text-secondary">
            {id ? "Update existing" : "Create new"} content
          </p>
          <h2 className="mt-1 text-2xl font-bold text-navy">
            {id ? "Edit" : "New"} course
          </h2>
        </div>
        <button className={primary} disabled={saving}>
          <CheckCircle2 size={16} />
          {saving ? "Saving…" : "Save course"}
        </button>
      </div>
      <div className={`${panel} grid gap-5 p-5`}>
        <label className="form-label">
          Program
          <select
            required
            className="form-input mt-2"
            value={values.program_id}
            onChange={(e) => setField("program_id", e.target.value)}
          >
            <option value="">Select a program</option>
            {programs.map((program) => (
              <option key={program.id} value={program.id}>
                {program.name}
              </option>
            ))}
          </select>
        </label>
        <label className="form-label">
          Course name
          <input
            required
            maxLength={150}
            className="form-input mt-2"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
          />
        </label>
        <div className="form-label">
          <span>Image</span>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-white px-4 py-2 text-sm font-medium text-navy hover:bg-[#f7f9fb]">
              <ImagePlus size={16} />
              <span>{displayImageUrl ? "Change image" : "Choose image"}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="sr-only"
                onChange={handleImageChange}
              />
            </label>
            {imageFile && (
              <span className="text-xs text-text-secondary">
                {imageFile.name}
              </span>
            )}
            {displayImageUrl && (
              <button
                type="button"
                onClick={clearImage}
                className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
              >
                <X size={14} />
                Remove
              </button>
            )}
          </div>
          {displayImageUrl && (
            <div className="mt-3">
              <img
                src={displayImageUrl}
                alt="Course preview"
                className="h-36 w-56 rounded-md border border-border object-cover"
              />
            </div>
          )}
        </div>
        <label className="form-label">
          Description
          <textarea
            rows={7}
            className="form-textarea mt-2"
            value={values.description}
            onChange={(e) => setField("description", e.target.value)}
          />
        </label>
        <label className="form-label">
          Course Type
          <select
            required
            className="form-input mt-2"
            value={values.course_type}
            onChange={(e) =>
              setField("course_type", e.target.value as CourseType)
            }
          >
            {COURSE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>
    </form>
  );
}
