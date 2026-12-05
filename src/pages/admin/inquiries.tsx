import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Search } from "lucide-react";
import toast from "react-hot-toast";
import { inquiryService } from "../../services/mockService";
import type { Inquiry, InquiryStatus } from "../../types";
import { panel, primary, statuses } from "./_shared";

export function Inquiries() {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [selected, setSelected] = useState<Inquiry>();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [note, setNote] = useState("");
  const load = () => {
    void inquiryService.getAll().then(setItems);
  };
  useEffect(load, []);
  const filtered = items.filter(
    (i) =>
      `${i.fullName} ${i.email} ${i.interestedCourse}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (filter === "all" || i.status === filter),
  );
  const changeStatus = async (status: InquiryStatus) => {
    if (!selected) return;
    const updated = await inquiryService.updateStatus(selected.id, status);
    setSelected(updated);
    load();
    toast.success("Inquiry status updated");
  };
  const addNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!selected || !note.trim()) return;
    const updated = await inquiryService.addNote(selected.id, note.trim());
    setSelected(updated);
    setNote("");
    load();
    toast.success("Note added");
  };
  return (
    <div>
      <div className="mb-6">
        <p className="text-sm text-text-secondary">Student pipeline</p>
        <h2 className="mt-1 text-2xl font-bold text-navy">
          Inquiries{" "}
          <span className="ml-2 rounded-full bg-[#eaf2f8] px-2.5 py-1 text-sm">
            {items.filter((i) => i.status === "new").length} new
          </span>
        </h2>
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
              placeholder="Search name, email or course"
            />
          </label>
          <select
            className="form-select py-2 sm:w-48"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All statuses</option>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-[#f7f9fb]">
              <tr>
                <th className="table-th">Student</th>
                <th className="table-th">Program</th>
                <th className="table-th">Received</th>
                <th className="table-th">Status</th>
                <th className="table-th"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((i) => (
                <tr key={i.id} className="border-t border-border">
                  <td className="table-td">
                    <button
                      onClick={() => setSelected(i)}
                      className="text-left"
                    >
                      <strong className="block text-navy">{i.fullName}</strong>
                      <span className="text-xs text-text-secondary">
                        {i.email}
                      </span>
                    </button>
                  </td>
                  <td className="table-td">{i.interestedCourse}</td>
                  <td className="table-td">
                    {new Date(i.createdAt).toLocaleDateString()}
                  </td>
                  <td className="table-td">
                    <span className="rounded bg-[#f5f0e5] px-2 py-1 text-xs capitalize text-[#80652e]">
                      {i.status}
                    </span>
                  </td>
                  <td className="table-td text-right">
                    <button
                      onClick={() => setSelected(i)}
                      className="text-sm font-semibold text-navy"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="p-8 text-center text-sm text-text-secondary">
              No inquiries found.
            </p>
          )}
        </div>
      </div>
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-navy/40"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(undefined);
          }}
        >
          <aside className="h-full w-full max-w-xl overflow-auto bg-white p-5 shadow-xl sm:p-7">
            <div className="flex justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#927033]">
                  Inquiry details
                </p>
                <h3 className="mt-2 text-xl font-bold text-navy">
                  {selected.fullName}
                </h3>
              </div>
              <button
                aria-label="Close detail"
                onClick={() => setSelected(undefined)}
                className="text-2xl text-text-secondary"
              >
                ×
              </button>
            </div>
            <p className="mt-1 text-sm text-text-secondary">
              {selected.email} · {selected.phone}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 rounded-md bg-[#f5f8fc] p-4 text-sm">
              <div>
                <span className="text-xs text-text-secondary">
                  Interested in
                </span>
                <strong className="mt-1 block text-navy">
                  {selected.interestedCourse}
                </strong>
              </div>
              <div>
                <span className="text-xs text-text-secondary">
                  Preferred university
                </span>
                <strong className="mt-1 block text-navy">
                  {selected.preferredUniversity || "Not specified"}
                </strong>
              </div>
            </div>
            <p className="mt-5 whitespace-pre-line text-sm leading-6 text-text-main">
              {selected.message}
            </p>
            <label className="form-label mt-6">
              Pipeline status
              <select
                className="form-select mt-2"
                value={selected.status}
                onChange={(e) =>
                  void changeStatus(e.target.value as InquiryStatus)
                }
              >
                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <div className="mt-7">
              <h4 className="font-bold text-navy">Internal notes</h4>
              <div className="mt-3 space-y-3">
                {(selected.notes || []).map((n) => (
                  <div key={n.id} className="border-l-2 border-gold pl-3">
                    <p className="text-sm text-text-main">{n.content}</p>
                    <p className="mt-1 text-xs text-text-secondary">
                      {n.createdBy} ·{" "}
                      {new Date(n.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
              <form onSubmit={(e) => void addNote(e)} className="mt-4">
                <textarea
                  className="form-textarea"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add a follow-up note"
                />
                <button className={`${primary} mt-2`} disabled={!note.trim()}>
                  Add note
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
