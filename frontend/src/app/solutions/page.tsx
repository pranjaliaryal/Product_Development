"use client";

import { useEffect, useState } from "react";
import SolutionCard from "@/components/SolutionCard";
import { getSolutions, type Solution } from "@/lib/api";

export default function SolutionsPage() {
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getSolutions()
      .then(setSolutions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Our Solutions
          </h1>
          <p className="text-muted max-w-xl mx-auto">
            We provide a range of AI-powered services to help your business grow
            and stay ahead of the competition.
          </p>
        </div>

        {loading && (
          <p className="text-center text-muted py-10">Loading solutions...</p>
        )}
        {error && (
          <p className="text-center text-red-500 py-10">{error}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s) => (
            <SolutionCard
              key={s.id}
              id={s.id}
              icon={s.icon}
              title={s.title}
              description={s.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
