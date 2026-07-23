export type ProjectLink = {
  label: string;
  href: string;
};

/**
 * A "part" is a sub-report within a larger project (e.g. one of the three
 * reports inside "The Data Behind Higher Education"). Rendered as its own
 * section on the project's detail page.
 */
export type ProjectPart = {
  label: string; // short kicker, e.g. "Part 1 · Exploratory Analysis"
  title: string;
  tagline: string; // one-line hook shown under the title
  methods: string[]; // technique tags for this part
  description: string[]; // one paragraph per array entry
  link?: ProjectLink; // link to the full report PDF
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tools: string[];
  year?: string;
  tagline?: string; // one-line italic hook shown under the title on the detail page
  description: string[];
  parts?: ProjectPart[]; // optional multi-report breakdown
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
    tools: ["Python", "Econometrics", "OLS Regression"],
    year: "2025",
    tagline:
      "Did uneven post-COVID inflation expose structural cracks in Europe's shared monetary system?",
    description: [
      "I conducted this independent research project for a European Monetary Integration course while studying abroad in Prague, examining whether uneven inflation across Eurozone countries could threaten the stability of the shared monetary system during the post-COVID recovery. Because the European Central Bank sets one monetary policy for every member state, persistent inflation differences between countries strain the union — a tension at the heart of Optimal Currency Area theory.",

      "Using 2021 data from Eurostat, the OECD, and the World Bank, I built a cross-sectional OLS regression across 18 Eurozone countries, modeling each country's inflation differential from the euro-area average against a set of structural and cyclical factors: labor productivity, unit labor cost growth, energy import dependency, government expenditure, log debt-to-GDP, and a North–South regional indicator. I dropped GDP per capita and unemployment after their VIF values flagged severe multicollinearity.",

      "The model explained about 63% of the variation in inflation differentials (adjusted R² = 0.42) and was significant at the 10% level. Debt-to-GDP emerged as the strongest and only significant predictor — higher-debt countries showed smaller inflation differentials, a relationship that held on its own at the 5% level. Most other factors pointed in the directions the literature predicts but fell short of significance in the small 18-country sample, underscoring how difficult a single monetary policy is to apply across economically divergent economies.",
    ],
    links: [
      { label: "View My Project", href: "/Inflation as a Threat to Eurozone Stability.pdf" },
    ],
  },
  {
    slug: "example-project-two",
    title: "The Data Behind Higher Education",
    summary:
      "A three-part data science series on how income, academic performance, tuition, and selectivity shape the U.S. university landscape.",
    tools: ["R", "Statistical Modeling", "EDA", "Data Viz"],
    year: "2025",
    description: [
      "This is a three-part research series examining how income, academic performance, tuition, and institutional selectivity shape the U.S. higher education landscape. Each part builds on the last — starting with exploratory analysis of who applies where, then modeling what drives the price of college, and finally predicting which universities reach the top of the national rankings.",

      "Across all three reports I worked in R — cleaning and wrangling the data, building comparative visualizations, and fitting and validating linear and logistic regression models. The three reports below can be read on their own or as a connected story.",
    ],
    parts: [
      {
        label: "Part 1 · Exploratory Analysis",
        title: "Who Applies Where: Income and Elite College Admissions",
        tagline:
          "Do the wealthiest students apply to selective colleges at higher rates than the middle class?",
        methods: ["R", "tidyverse", "ggplot2", "EDA"],
        description: [
          "Using the Elite College Admissions dataset — administrative records from Opportunity Insights linking IRS parental income to SAT/ACT scores and application behavior across 139 U.S. colleges — I explored whether students from the top 1% of the income distribution apply to selective schools at higher rates than middle-class (70–80th percentile) families.",
          "After reshaping the data by income group and selectivity tier, I compared test-score-reweighted relative application rates across Ivy Plus, other elite, and selective public and private schools using boxplots and a tier-level gap chart.",
          "Top 1% students applied at higher rates in every single college tier. The gap was most pronounced at highly selective private and selective private colleges — often two to three times the college-wide average — and smallest at Ivy Plus and highly selective public schools, suggesting real or perceived financial barriers steer where qualified middle-income students apply.",
        ],
        // Update this href after you rename/rebrand the PDF.
        link: {
          label: "View Full Report",
          href: "/Analysis-Report-1_Ryan_Boersma.pdf",
        },
      },
      {
        label: "Part 2 · Linear Regression",
        title: "What Drives the Price of College",
        tagline:
          "Can academic performance and student wealth predict a university's tuition?",
        methods: ["R", "OLS", "Regression Diagnostics"],
        description: [
          "Drawing on the University Test Scores dataset — 1,000 U.S. institutions and 37 variables combining the College Scorecard, Opportunity Insights, and U.S. News rankings — I built an OLS model to predict out-of-state tuition from academic and socioeconomic factors.",
          "I ran the full diagnostic workflow: checking multicollinearity with VIF, identifying influential observations with Cook's Distance, DFFITS, and DFBETAS, and validating the assumptions of normality (Shapiro-Wilk, Q–Q), homoscedasticity (Breusch-Pagan), independence (Durbin-Watson), and linearity before finalizing the model.",
          "The final model explained about 76% of the variation in tuition (R² = 0.76). Higher SAT averages (roughly +$66 per point), a larger share of top-5%-income students (about +$35,000), and smaller enrollment were the strongest predictors — reinforcing how closely price tracks selectivity and student wealth.",
        ],
        // Update this href after you rename/rebrand the PDF.
        link: {
          label: "View Full Report",
          href: "/Analysis-Report-2_Ryan_Boersma.pdf",
        },
      },
      {
        label: "Part 3 · Logistic Regression",
        title: "Predicting the Top 100",
        tagline:
          "Can a handful of public metrics predict whether a university lands in the U.S. News Top 100?",
        methods: ["R", "Logistic Regression", "Classification"],
        description: [
          "Building on the tuition analysis, I reframed the question as a classification problem: using the same university dataset, can academic and socioeconomic metrics predict whether a school appears in the U.S. News Top 100? Only about 9% of schools carry that status, making this a heavily imbalanced outcome.",
          "I fit a logistic regression, then trimmed it to two significant predictors — average SAT and total undergraduate enrollment — after checking multicollinearity and interpreting the coefficients as odds ratios (McFadden pseudo-R² ≈ 0.61).",
          "The default 0.50 classification threshold produced strong specificity but weak sensitivity, a symptom of the class imbalance. Lowering the cutoff to 0.10 raised sensitivity from 0.61 to 0.93 and balanced accuracy to 0.92 — correctly identifying over 93% of Top 100 universities while still filtering out the overwhelming majority of unranked schools.",
        ],
        // Update this href after you rename/rebrand the PDF.
        link: {
          label: "View Full Report",
          href: "/Analysis-Report-3_Ryan_Boersma.pdf",
        },
      },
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
