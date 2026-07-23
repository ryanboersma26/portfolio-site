"use client";

import { useState } from "react";
import SocialLink from "@/components/SocialLink";

export default function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="md:hidden border-b border-[#1e3a5f] bg-[var(--surface)] sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-4">
        <div>
          <h1 className="text-lg font-bold font-heading">Ryan Boersma</h1>
          <p className="text-xs text-[var(--muted)]">Business Analyst</p>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[var(--foreground)] text-2xl leading-none"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--border)] px-4 py-4 flex flex-col gap-3">
          <a
            href="/#projects"
            className="text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </a>
          <div className="flex gap-3 pt-2">
            <SocialLink href="mailto:ryanpboersma@gmail.com">Email</SocialLink>
            <SocialLink href="https://www.linkedin.com/in/ryan-boersma1/">
              LinkedIn
            </SocialLink>
          </div>
        </div>
      )}
    </nav>
  );
}
