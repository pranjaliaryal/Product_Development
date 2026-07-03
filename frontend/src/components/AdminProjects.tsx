"use client";

import { useEffect, useState } from "react";
import { getSolutions, getAllProjects, createProject, updateProject, deleteProject, type Solution, type Project } from "@/lib/api";

interface FormState {
  solution_id: string;
  title: string;
  description: string;
  client_name: string;
  status: string;
}

const emptyForm: FormState = { solution_id: "", title: "", description: "", client_name: "", status: "completed" };

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [error, setError] = useState("");

  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") || "" : "";

  function load() {
    Promise.all([getAllProjects(token), getSolutions()])
      .then(([p, s]) => { setProjects(p); setSolutions(s); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  const solutionMap = Object.fromEntries(solutions.map((s) => [s.id, s]));

  function openCreate() {
    setEditId(null);
    setForm({ ...emptyForm, solution_id: solutions[0]?.id?.toString() || "" });
    setShowForm(true);
    setSelected(null);
    setError("");
  }

  function openEdit(p: Project) {
    setEditId(p.id);
    setForm({
      solution_id: p.solution_id.toString(),
      title: p.title,
      description: p.description,
      client_name: p.client_name || "",
      status: p.status,
    });
    setShowForm(true);
    setSelected(null);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const payload = { ...form, solution_id: Number(form.solution_id) };
    try {
      if (editId) {
        await updateProject(token, editId, payload);
      } else {
        await createProject(token, payload);
      }
      setShowForm(false);
      load();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed");
    }
  }

  async function handleDelete(p: Project) {
    if (!confirm(`Delete project "${p.title}"?`)) return;
    try {
      await deleteProject(token, p.id);
      setSelected(null);
      load();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  if (loading) return <p className="text-center text-muted py-10">Loading...</p>;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <p className="text-sm text-muted">{projects.length} project(s)</p>
        <button onClick={openCreate} className="bg-primary text-white text-sm px-5 py-2 rounded-lg hover:bg-primary-dark transition">
          + Add Project
        </button>
      </div>

      {error && <p className="text-red-500 text-sm px-6 pt-3">{error}</p>}

      {/* Create/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl mx-4 max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold text-secondary text-lg">{editId ? "Edit Project" : "New Project"}</h2>
              <button onClick={() => setShowForm(false)} className="text-muted hover:text-secondary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">Solution Category</label>
                <select name="solution_id" required value={form.solution_id} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  {solutions.map((s) => (
                    <option key={s.id} value={s.id}>{s.icon} {s.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">Project Title</label>
                <input name="title" required value={form.title} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">Description</label>
                <textarea name="description" required rows={4} value={form.description} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Client Name (optional)</label>
                  <input name="client_name" value={form.client_name} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Status</label>
                  <select name="status" value={form.status} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="completed">Completed</option>
                    <option value="in-progress">In Progress</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition">
                {editId ? "Save Changes" : "Create Project"}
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
              <h2 className="font-semibold text-secondary text-lg">{selected.title}</h2>
              <button onClick={() => setSelected(null)} className="text-muted hover:text-secondary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-6 py-5 overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Category</p>
                  <p className="text-sm text-secondary">
                    {solutionMap[selected.solution_id] ? `${solutionMap[selected.solution_id].icon} ${solutionMap[selected.solution_id].title}` : "-"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Status</p>
                  <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${selected.status === "completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {selected.status}
                  </span>
                </div>
              </div>
              {selected.client_name && (
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Client</p>
                  <p className="text-sm text-secondary">{selected.client_name}</p>
                </div>
              )}
              <div>
                <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Description</p>
                <p className="text-sm text-secondary leading-relaxed whitespace-pre-wrap">{selected.description}</p>
              </div>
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
              <th className="px-6 py-3.5">Title</th>
              <th className="px-6 py-3.5">Category</th>
              <th className="px-6 py-3.5">Client</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {projects.map((p) => (
              <tr
                key={p.id}
                onClick={() => setSelected(p)}
                className="hover:bg-blue-50/50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4 font-medium text-secondary">{p.title}</td>
                <td className="px-6 py-4 text-muted">{solutionMap[p.solution_id]?.title || "-"}</td>
                <td className="px-6 py-4">{p.client_name || "-"}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${p.status === "completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-muted max-w-xs truncate">{p.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
