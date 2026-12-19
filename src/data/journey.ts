/**
 * Timeline milestones for the "My Journey" section.
 *
 * Everything the section shows comes from this file. Honesty rules:
 *  - `kind: "past"` and `"now"` describe things that actually happened or are happening.
 *  - `kind: "planned"` entries are goals. Write them as intentions ("Aiming to…"), never as results.
 *  - Do not add internships, certifications or awards here until they are real.
 */

export type JourneyKind = "past" | "now" | "planned";

export type JourneyEntry = {
  year: string;
  title: string;
  description: string;
  kind: JourneyKind;
  /** Short bullet points shown when the card is expanded. */
  highlights?: string[];
  /** Tools and topics from that period, shown as tags when expanded. */
  technologies?: string[];
  /** Featured entries are visually emphasised and open by default. Use for the current year. */
  featured?: boolean;
};

export const journeyIntro = {
  label: "04 / MY JOURNEY",
  heading: "Learning, experimenting and building.",
  description:
    "A simple map of where I've been and where I'm heading. Past years show what I've done, the current year shows what I'm working on, and future years are plans, not claims.",
};

/** Labels and screen-reader wording for each kind of milestone. */
export const journeyKindMeta: Record<JourneyKind, { label: string; srLabel: string }> = {
  past: { label: "Completed", srLabel: "Past milestone" },
  now: { label: "Now", srLabel: "Current milestone" },
  planned: { label: "Planned", srLabel: "Planned milestone, not yet achieved" },
};

export const journey: JourneyEntry[] = [
  {
    year: "2025",
    title: "Building the foundations",
    description:
      "My first serious year of programming. I focused on learning to think like a developer: writing small programs, breaking them, and understanding why they broke.",
    kind: "past",
    highlights: [
      "Learned core programming concepts through Python and Java.",
      "Practised by writing small Python programs and exercises.",
      "Experimented with hardware and IoT through an assistive smart-stick project.",
      "Started using Git and GitHub to keep my work organised.",
    ],
    technologies: ["Python", "Java", "Git", "GitHub", "IoT basics"],
  },
  {
    year: "2026",
    title: "Expanding into AI, data and finance",
    description:
      "This is where my interests came together. I'm moving from learning syntax to building projects that connect data, financial markets and modern web technology.",
    kind: "now",
    featured: true,
    highlights: [
      "Exploring datasets through exploratory data analysis projects with Pandas and visualisation libraries.",
      "Building Financial Market Intelligence, a Python and Streamlit platform for analysing Indian stock market data.",
      "Learning the fundamentals of machine learning and how models are trained and evaluated.",
      "Shaping Estate Frame, a creative studio idea for real estate marketing.",
      "Designing and building this portfolio with Next.js and React Three Fiber.",
    ],
    technologies: ["Pandas", "NumPy", "Plotly", "Streamlit", "Scikit-learn", "React", "Next.js"],
  },
  {
    year: "2027",
    title: "Going deeper",
    description:
      "My plan for the year: specialise further, take on more ambitious projects and get real-world experience working with a team.",
    kind: "planned",
    highlights: [
      "Aiming to apply for internships in AI, data or FinTech.",
      "Planning to go deeper into machine learning and deep learning.",
      "Hoping to turn one of my concepts into a working product.",
    ],
    technologies: ["TensorFlow", "PyTorch", "SQL", "Node.js"],
  },
  {
    year: "2028",
    title: "Graduation and what comes next",
    description:
      "Expected completion of my B.Tech in Information and Communication Technology, and the start of the next chapter as a builder.",
    kind: "planned",
    highlights: [
      "Expected to complete B.Tech ICT.",
      "Planning to continue building at the intersection of AI, finance and technology.",
    ],
  },
];
