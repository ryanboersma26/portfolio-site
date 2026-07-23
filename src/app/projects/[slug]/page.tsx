import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col bg-[var(--background)]">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-20 sm:px-8 sm:py-28">
        <Link
          href="/#projects"
          className="mb-10 inline-flex w-fit items-center gap-1 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          <span aria-hidden>←</span> Back to projects
        </Link>

        <div className="flex items-start justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight">
            {project.title}
          </h1>
          {project.year && (
            <span className="shrink-0 font-mono text-sm text-[var(--muted)]">
              {project.year}
            </span>
          )}
        </div>

        {project.tagline && (
          <p className="mt-2 italic leading-relaxed text-[var(--muted)]">
            {project.tagline}
          </p>
        )}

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

        <div className="mt-8 flex flex-col gap-4">
          {project.description.map((paragraph, i) => (
            <p key={i} className="leading-relaxed text-[var(--foreground)]">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Multi-report breakdown */}
        {project.parts && project.parts.length > 0 && (
          <div className="mt-14 flex flex-col gap-12">
            {project.parts.map((part) => (
              <section
                key={part.title}
                className="border-t border-[var(--border)] pt-8"
              >
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                  {part.label}
                </p>
                <h2 className="mt-3 text-xl font-bold tracking-tight">
                  {part.title}
                </h2>
                <p className="mt-2 italic leading-relaxed text-[var(--muted)]">
                  {part.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {part.methods.map((method) => (
                    <span
                      key={method}
                      className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono text-xs text-[var(--muted)]"
                    >
                      {method}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-4">
                  {part.description.map((paragraph, i) => (
                    <p
                      key={i}
                      className="leading-relaxed text-[var(--foreground)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {part.link && (
                  <a
                    href={part.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex text-sm font-medium text-[var(--accent)] underline underline-offset-4"
                  >
                    {part.link.label} ↗
                  </a>
                )}
              </section>
            ))}
          </div>
        )}

        {project.links && project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-5 border-t border-[var(--border)] pt-6">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[var(--accent)] underline underline-offset-4"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
