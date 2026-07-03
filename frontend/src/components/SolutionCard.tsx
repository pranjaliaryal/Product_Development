import Link from "next/link";

interface SolutionCardProps {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export default function SolutionCard({ id, icon, title, description }: SolutionCardProps) {
  return (
    <Link
      href={`/solutions/${id}`}
      className="block bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition"
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-secondary mb-2">{title}</h3>
      <p className="text-muted text-sm leading-relaxed">{description}</p>
      <span className="inline-block mt-3 text-primary text-xs font-medium">
        View projects &rarr;
      </span>
    </Link>
  );
}
