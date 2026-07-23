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
    title: "Inflation as a Threat to Eurozone Stability",
    summary:
      "An econometric study of whether uneven post-COVID inflation across Eurozone countries exposed structural weaknesses in Europe’s shared monetary system.",
    tools: ["Econometrics", "Python", "OLS"],
    year: "2025",
    description: [

  "I conducted this independent research project for a European Monetary Integration course while studying abroad in Prague, examining whether uneven inflation across Eurozone countries could threaten the stability of the shared monetary system.",

  "Using 2021 data from Eurostat, the OECD, and the World Bank, I built a cross-sectional OLS regression model to test how structural and cyclical factors—including labor costs, productivity, energy dependence, government spending, public debt, and regional differences—related to inflation differentials.",

  "The analysis found that public debt was the strongest predictor in the model and highlighted the difficulty of applying a single monetary policy across economically divergent countries, particularly during the uneven post-COVID recovery."

],
    links: [
      { label: "View My Project", href: "/Inflation as a Threat to Eurozone Stability.pdf" },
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
