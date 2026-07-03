"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getSolution, type SolutionWithProjects } from "@/lib/api";

export default function SolutionDetailPage() {
  const params = useParams();
  const [solution, setSolution] = useState<SolutionWithProjects | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const id = Number(params.id);
    if (!id) return;
    getSolution(id)
      .then(setSolution)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) return <p className="text-center text-muted py-20">Loading...</p>;
  if (error) return <p className="text-center text-red-500 py-20">{error}</p>;
  if (!solution) return null;

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back link */}
        <Link href="/solutions" className="text-primary text-sm hover:underline mb-6 inline-block">
          &larr; Back to Solutions
        </Link>

        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <span className="text-5xl">{solution.icon}</span>
          <div>
            <h1 className="text-3xl font-bold text-secondary">{solution.title}</h1>
            <p className="text-muted mt-2">{solution.description}</p>
          </div>
        </div>

        {/* Details */}
        {solution.details && (
          <div className="bg-light rounded-xl p-6 mb-10">
            <p className="text-secondary text-sm leading-relaxed">{solution.details}</p>
          </div>
        )}

        {/* Projects */}
        <h2 className="text-xl font-semibold text-secondary mb-6">
          Projects ({solution.projects.length})
        </h2>

        {solution.projects.length === 0 ? (
          <p className="text-muted text-sm">No projects under this category yet.</p>
        ) : (
          <div className="space-y-4">
            {solution.projects.map((project) => (
              <div key={project.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-secondary">{project.title}</h3>
                    {project.client_name && (
                      <p className="text-xs text-muted mt-1">Client: {project.client_name}</p>
                    )}
                    <p className="text-sm text-muted mt-2 leading-relaxed">{project.description}</p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full shrink-0 ${
                      project.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
