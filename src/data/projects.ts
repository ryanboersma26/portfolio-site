export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tools: string[];
  year?: string;
  description: string[];
  links?: ProjectLink[];
};

/**
 * Edit this array to add, remove, or update projects.
 * `summary` shows on the card; `description` (one paragraph per array entry)
 * shows on the project's full detail page at /projects/[slug].
 */
export const projects: Project[] = [
  {
    slug: "example-project-one",
    title: "Example Project One",
    summary:
      "One or two sentences describing the problem you solved and the impact it had.",
    tools: ["Excel", "SQL", "Python"],
    year: "2025",
    description: [
      "Replace this with a short paragraph on the context: what team or business problem you were working on.",
      "Add a paragraph on your approach and what you built — dashboards, models, process changes, etc.",
      "Close with the outcome: time saved, revenue impact, accuracy improved, decisions enabled.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/ryanboersma26" },
    ],
  },
  {
    slug: "example-project-two",
    title: "Example Project Two",
    summary:
      "One or two sentences describing the problem you solved and the impact it had.",
    tools: ["Tableau", "SQL"],
    year: "2024",
    description: [
      "Replace this with a short paragraph on the context: what team or business problem you were working on.",
      "Add a paragraph on your approach and what you built.",
      "Close with the outcome.",
    ],
  },
  {
    slug: "example-project-three",
    title: "Example Project Three",
    summary:
      "One or two sentences describing the problem you solved and the impact it had.",
    tools: ["Python", "Data Science"],
    year: "2023",
    description: [
      "Replace this with a short paragraph on the context: what team or business problem you were working on.",
      "Add a paragraph on your approach and what you built.",
      "Close with the outcome.",
    ],
  },
];
