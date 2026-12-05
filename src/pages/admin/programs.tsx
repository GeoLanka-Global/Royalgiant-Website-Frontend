import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ImagePlus, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { API_BASE_URL, API_ENDPOINTS } from "../../config/apiConfig";
import apiService, { extractErrorMessage } from "../../services/apiService";

// ─── Types ──────────────────────────────────────────────────

interface Program {
  id: number;
  name: string;
  image: string | null;
  description: string | null;
  created_at: string | null;
  updated_at: string | null;
}

type ProgramValues = { name: string; description: string };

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

const programApi = {
  getAll: async () => {
    const res = await apiService.get<ApiResponse<Program[]>>(
      API_ENDPOINTS.programs.list,
    );
    return res.data;
  },
  getById: async (id: string) => {
    const res = await apiService.get<ApiResponse<Program>>(
      API_ENDPOINTS.programs.byId(id),
    );
    return res.data;
  },
  create: async (data: FormData) => {
    const res = await apiService.post<ApiResponse<Program>>(
      API_ENDPOINTS.programs.create,
      data,
    );
    return res.data;
  },
  update: async (id: string, data: FormData) => {
    const res = await apiService.put<ApiResponse<Program>>(
      API_ENDPOINTS.programs.update(id),
      data,
    );
    return res.data;
  },
  delete: async (id: number) => {
    await apiService.delete<ApiResponse<void>>(
      API_ENDPOINTS.programs.delete(id),
    );
  },
};

const errorMessage = (error: unknown) => extractErrorMessage(error);

const panel = "rounded-lg border border-border bg-white";
const primary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-secondary disabled:opacity-50";

// ─── Program List ───────────────────────────────────────────

export function Programs() {
  const [items, setItems] = useState<Program[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    programApi
      .getAll()
      .then(setItems)
      .catch((error) => toast.error(errorMessage(error)))
      .finally(() => setLoading(false));
  }, []);

  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );

  const remove = async (id: number) => {
    if (!window.confirm("Delete this program? This cannot be undone.")) return;
    try {
      await programApi.delete(id);
      setItems((current) => current.filter((item) => item.id !== id));
      toast.success("Program deleted");
    } catch (error) {
      toast.error(errorMessage(error));
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-text-secondary">Content library</p>
          <h2 className="mt-1 text-2xl font-bold text-navy">Programs</h2>
        </div>
        <Link to="/admin/programs/create" className={primary}>
          <Plus size={16} />
          Add program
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
              placeholder="Search programs"
            />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left">
            <thead className="bg-[#f7f9fb]">
              <tr>
                <th className="table-th">Image</th>
                <th className="table-th">Name</th>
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
                          to={`/admin/programs/${item.id}/edit`}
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
              {loading ? "Loading programs…" : "No matching programs."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Program Editor ─────────────────────────────────────────

const emptyValues: ProgramValues = { name: "", description: "" };

export function ProgramEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [values, setValues] = useState<ProgramValues>(emptyValues);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    programApi
      .getById(id)
      .then((item) => {
        setValues({
          name: item.name,
          description: item.description ?? "",
        });
        setExistingImage(item.image);
        setLoading(false);
      })
      .catch((error) => {
        toast.error(errorMessage(error));
        navigate("/admin/programs");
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

  const setField = (name: keyof ProgramValues, value: string) =>
    setValues((current) => ({ ...current, [name]: value }));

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
      formData.append("name", values.name);
      formData.append("description", values.description);
      if (imageFile) {
        formData.append("image", imageFile);
      } else if (removeImage) {
        formData.append("removeImage", "true");
      }

      if (id) await programApi.update(id, formData);
      else await programApi.create(formData);
      toast.success(`Program ${id ? "updated" : "created"}`);
      navigate("/admin/programs");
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
        onClick={() => navigate("/admin/programs")}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-text-secondary"
      >
        <ArrowLeft size={16} />
        Back to Programs
      </button>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-text-secondary">
            {id ? "Update existing" : "Create new"} content
          </p>
          <h2 className="mt-1 text-2xl font-bold text-navy">
            {id ? "Edit" : "New"} program
          </h2>
        </div>
        <button className={primary} disabled={saving}>
          <CheckCircle2 size={16} />
          {saving ? "Saving…" : "Save program"}
        </button>
      </div>
      <div className={`${panel} grid gap-5 p-5`}>
        <label className="form-label">
          Program name
          <input
            required
            maxLength={150}
            className="form-input mt-2"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
          />
        </label>
        <div className="form-label">
          <span>Program image</span>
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
                alt="Program preview"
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
      </div>
    </form>
  );
}