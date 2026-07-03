"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getInquiries, markInquiryViewed, deleteInquiry } from "@/lib/api";

interface Inquiry {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  country: string | null;
  job_title: string | null;
  job_details: string;
  viewed: boolean;
  submitted_at: string;
}

export default function InquiryTable() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const router = useRouter();

  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") || "" : "";

  function load() {
    if (!token) { router.push("/admin/login"); return; }
    getInquiries(token)
      .then(setInquiries)
      .catch((err) => {
        if (err.message === "Unauthorized") {
          localStorage.removeItem("admin_token");
          router.push("/admin/login");
        } else {
          setError(err.message);
        }
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function handleOpen(inq: Inquiry) {
    setSelected(inq);
    if (!inq.viewed) {
      try {
        await markInquiryViewed(token, inq.id);
        setInquiries((prev) => prev.map((i) => i.id === inq.id ? { ...i, viewed: true } : i));
      } catch {}
    }
  }

  async function handleDelete(inq: Inquiry) {
    if (!confirm(`Delete inquiry from "${inq.name}"?`)) return;
    try {
      await deleteInquiry(token, inq.id);
      setSelected(null);
      setInquiries((prev) => prev.filter((i) => i.id !== inq.id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  }

  if (loading) return <p className="text-center text-muted py-10">Loading inquiries...</p>;
  if (error) return <p className="text-center text-red-500 py-10">{error}</p>;
  if (inquiries.length === 0) return <p className="text-center text-muted py-10">No inquiries yet.</p>;

  const unviewed = inquiries.filter((i) => !i.viewed).length;

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <p className="text-sm text-muted">{inquiries.length} inquiry(ies)</p>
          {unviewed > 0 && (
            <span className="bg-red-100 text-red-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {unviewed} new
            </span>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50/80 text-xs text-muted uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3.5 w-8"></th>
              <th className="px-6 py-3.5">#</th>
              <th className="px-6 py-3.5">Name</th>
              <th className="px-6 py-3.5">Email</th>
              <th className="px-6 py-3.5">Phone</th>
              <th className="px-6 py-3.5">Company</th>
              <th className="px-6 py-3.5">Country</th>
              <th className="px-6 py-3.5">Job Title</th>
              <th className="px-6 py-3.5">Details</th>
              <th className="px-6 py-3.5">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {inquiries.map((inq, i) => (
              <tr
                key={inq.id}
                onClick={() => handleOpen(inq)}
                className={`cursor-pointer transition-colors ${
                  inq.viewed
                    ? "hover:bg-gray-50"
                    : "bg-blue-50/30 hover:bg-blue-50/60 font-medium"
                }`}
              >
                <td className="px-6 py-4">
                  {!inq.viewed && (
                    <span className="inline-block w-2 h-2 rounded-full bg-primary" title="New" />
                  )}
                </td>
                <td className="px-6 py-4 text-muted">{i + 1}</td>
                <td className="px-6 py-4 text-secondary">{inq.name}</td>
                <td className="px-6 py-4">{inq.email}</td>
                <td className="px-6 py-4">{inq.phone || "-"}</td>
                <td className="px-6 py-4">{inq.company_name || "-"}</td>
                <td className="px-6 py-4">{inq.country || "-"}</td>
                <td className="px-6 py-4">{inq.job_title || "-"}</td>
                <td className="px-6 py-4 text-muted max-w-xs truncate">{inq.job_details}</td>
                <td className="px-6 py-4 text-muted whitespace-nowrap">
                  {new Date(inq.submitted_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div className="flex items-center gap-3">
                <h2 className="font-semibold text-secondary text-lg">Inquiry from {selected.name}</h2>
                {selected.viewed ? (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-muted">Viewed</span>
                ) : (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-primary">New</span>
                )}
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-muted hover:text-secondary transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-6 py-5 overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Name</p>
                  <p className="text-sm text-secondary">{selected.name}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Email</p>
                  <p className="text-sm text-secondary">{selected.email}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Phone</p>
                  <p className="text-sm text-secondary">{selected.phone || "-"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Company</p>
                  <p className="text-sm text-secondary">{selected.company_name || "-"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Country</p>
                  <p className="text-sm text-secondary">{selected.country || "-"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Job Title</p>
                  <p className="text-sm text-secondary">{selected.job_title || "-"}</p>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Job Details</p>
                <p className="text-sm text-secondary leading-relaxed whitespace-pre-wrap">{selected.job_details}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">Submitted</p>
                <p className="text-sm text-secondary">{new Date(selected.submitted_at).toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t bg-gray-50 rounded-b-xl">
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
    </>
  );
}
