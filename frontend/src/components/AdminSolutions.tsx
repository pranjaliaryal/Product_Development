"use client";

import { useEffect, useState } from "react";
import { getSolutions, createSolution, updateSolution, deleteSolution, type Solution } from "@/lib/api";

interface FormState {
  icon: string;
  title: string;
  description: string;
  details: string;
}

const emptyForm: FormState = { icon: "", title: "", description: "", details: "" };

export default function AdminSolutions() {
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState<Solution | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [error, setError] = useState("");

  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") || "" : "";

  function load() {
    getSolutions().then(setSolutions).catch(() => {}).finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  function openCreate() {
    setEditId(null);
    setForm(emptyForm);
    setShowForm(true);
    setSelected(null);
    setError("");
  }

  function openEdit(s: Solution) {
    setEditId(s.id);
    setForm({ icon: s.icon, title: s.title, description: s.description, details: s.details || "" });
    setShowForm(true);
    setSelected(null);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      if (editId) {
        await updateSolution(token, editId, form);
      } else {
        await createSolution(token, form);
      }
      setShowForm(false);
      load();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed");
    }
  }

  async function handleDelete(s: Solution) {
    if (!confirm(`Delete "${s.title}" and all its projects?`)) return;
    try {
      await deleteSolution(token, s.id);
      setSelected(null);
      load();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  if (loading) return <p className="text-center text-muted py-10">Loading...</p>;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <p className="text-sm text-muted">{solutions.length} solution(s)</p>
        <button onClick={openCreate} className="bg-primary text-white text-sm px-5 py-2 rounded-lg hover:bg-primary-dark transition">
          + Add Solution
        </button>
      </div>

      {error && <p className="text-red-500 text-sm px-6 pt-3">{error}</p>}

      {/* Create/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl mx-4 max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold text-secondary text-lg">{editId ? "Edit Solution" : "New Solution"}</h2>
              <button onClick={() => setShowForm(false)} className="text-muted hover:text-secondary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-[70px_1fr] gap-4">
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Icon</label>
                  <input name="icon" required value={form.icon} onChange={handleChange} placeholder="🧠" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Title</label>
                  <input name="title" required value={form.title} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">Short Description</label>
                <textarea name="description" required rows={2} value={form.description} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">Detailed Description (optional)</label>
                <textarea name="details" rows={5} value={form.details} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition">
                {editId ? "Save Changes" : "Create Solution"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selected.icon}</span>
                <h2 className="font-semibold text-secondary text-lg">{selected.title}</h2>
              </div>
              <button onClick={() => setSelected(null)} className="text-muted hover:text-secondary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-6 py-5 overflow-y-auto space-y-4">
              <div>
                <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Description</p>
                <p className="text-sm text-secondary leading-relaxed">{selected.description}</p>
              </div>
              {selected.details && (
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Details</p>
                  <p className="text-sm text-secondary leading-relaxed whitespace-pre-wrap">{selected.details}</p>
                </div>
              )}
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t bg-gray-50 rounded-b-xl">
              <button
                onClick={() => openEdit(selected)}
                className="px-4 py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(selected)}
                className="px-4 py-2 text-sm font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-600 hover:text-white transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50/80 text-xs text-muted uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3.5">Icon</th>
              <th className="px-6 py-3.5">Title</th>
              <th className="px-6 py-3.5">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {solutions.map((s) => (
              <tr
                key={s.id}
                onClick={() => setSelected(s)}
                className="hover:bg-blue-50/50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4 text-2xl">{s.icon}</td>
                <td className="px-6 py-4 font-medium text-secondary">{s.title}</td>
                <td className="px-6 py-4 text-muted max-w-md truncate">{s.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
