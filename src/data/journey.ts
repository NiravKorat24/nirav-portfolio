/** Timeline milestones. Future years are plans, not claims. Add or edit entries freely. */
export type JourneyEntry = {
  year: string;
  title: string;
  description: string;
  kind: "past" | "now" | "planned";
};

export const journeyIntro = {
  label: "04 / MY JOURNEY",
  heading: "Learning, experimenting and building.",
};

export const journey: JourneyEntry[] = [
  {
    year: "2025",
    title: "Foundations",
    description: "Building programming foundations and exploring software development.",
    kind: "past",
  },
  {
    year: "2026",
    title: "Expanding the map",
    description: "Expanding interests into AI, machine learning, finance and product development.",
    kind: "now",
  },
  {
    year: "2027",
    title: "Going deeper",
    description: "Planned advanced projects, internships and deeper technical specialization.",
    kind: "planned",
  },
  {
    year: "2028",
    title: "Graduation",
    description: "Expected completion of B.Tech ICT.",
    kind: "planned",
  },
];
