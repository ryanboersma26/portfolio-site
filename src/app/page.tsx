import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="flex-1 bg-[var(--background)] md:border-l md:border-[#1e3a5f]">
      <div className="mx-auto w-full max-w-2xl px-6 py-20 sm:px-8 sm:py-28">
        {/* Projects */}
        <section id="projects">
          <h2 className="mb-6 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
            Projects
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Ryan Boersma</span>
        </footer>
      </div>
    </main>
  );
}
