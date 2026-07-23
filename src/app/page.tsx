import SocialLink from "@/components/SocialLink";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-[var(--background)]">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-20 sm:px-8 sm:py-28">
        {/* Hero */}
        <section className="flex flex-col gap-5">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Ryan Boersma
          </h1>
          <p className="text-lg text-[var(--muted)]">
            Business Analyst
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <SocialLink href="mailto:ryanpboersma@gmail.com">
              ryanpboersma@gmail.com
            </SocialLink>
            <SocialLink href="https://www.linkedin.com/in/ryan-boersma1/">
              LinkedIn
            </SocialLink>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-16">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
            About
          </h2>
          <p className="max-w-2xl leading-relaxed text-[var(--foreground)]">
            I&apos;m a Business Analyst with a B.S. in Engineering Science and
            Economics from Vanderbilt University, with a minor in Data
            Science. I like turning messy problems into clear, data-backed
            decisions.
          </p>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-16">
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
          <div className="flex gap-5">
            <SocialLink href="mailto:ryanpboersma@gmail.com">Email</SocialLink>
            <SocialLink href="https://www.linkedin.com/in/ryan-boersma1/">
              LinkedIn
            </SocialLink>
          </div>
        </footer>
      </main>
    </div>
  );
}
