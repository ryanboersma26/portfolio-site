import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          {project.year && (
            <span className="shrink-0 font-mono text-xs text-[var(--muted)]">
              {project.year}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono text-xs text-[var(--muted)]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
      <Link
        href={`/projects/${project.slug}`}
        className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)]"
      >
        View project
        <span
          aria-hidden
          className="transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </Link>
    </div>
  );
}
