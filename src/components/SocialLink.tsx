type SocialLinkProps = {
  href: string;
  children: React.ReactNode;
};

export default function SocialLink({ href, children }: SocialLinkProps) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="text-sm text-[var(--muted)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
    >
      {children}
    </a>
  );
}
