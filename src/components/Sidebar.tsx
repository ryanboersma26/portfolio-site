import SocialLink from "@/components/SocialLink";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:h-screen md:w-64 md:flex-col md:border-r md:border-[#1e3a5f] md:px-6 md:py-8 md:sticky md:top-0">
      <div className="flex flex-col gap-8">
        {/* Name & Title */}
        <div>
          <h1 className="text-2xl font-bold font-heading">Ryan Boersma</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Business Analyst</p>
          <p className="mt-4 text-sm text-[var(--muted)]">Vanderbilt University</p>
          <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed space-y-1">
            <div>B.S. Engineering Science & Economics</div>
            <div>Data Science Minor</div>
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-4 text-sm">
          <a
            href="/#projects"
            className="text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
          >
            Projects
          </a>
        </nav>

        {/* Contact Links */}
        <div className="mt-auto flex flex-col gap-2">
          <SocialLink href="mailto:ryanpboersma@gmail.com">Email</SocialLink>
          <SocialLink href="https://www.linkedin.com/in/ryan-boersma1/">
            LinkedIn
          </SocialLink>
        </div>
      </div>
    </aside>
  );
}
