/**
 * Technologies grouped by category. Only list what you know or are actively learning.
 * `level` is honest and optional: "using" = used in projects, "learning" = actively learning.
 */
export type Skill = { name: string; level: "using" | "learning"; mark: string };
export type SkillGroup = { id: string; title: string; index: string; blurb: string; skills: Skill[] };

export const skillsIntro = {
  label: "03 / EXPERTISE",
  heading: "Tools I use to bring ideas to life.",
  note: "Grouped by what I use them for. Tags mark what I build with versus what I'm still learning.",
};

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    index: "A",
    title: "Programming",
    blurb: "The languages I think and build in.",
    skills: [
      { name: "Python", level: "using", mark: "Py" },
      { name: "Java", level: "using", mark: "Jv" },
      { name: "JavaScript", level: "using", mark: "JS" },
    ],
  },
  {
    id: "data",
    index: "B",
    title: "Data & Analytics",
    blurb: "Cleaning, analysing and visualising data.",
    skills: [
      { name: "NumPy", level: "using", mark: "Np" },
      { name: "Pandas", level: "using", mark: "Pd" },
      { name: "SQL", level: "using", mark: "Sq" },
      { name: "Plotly", level: "using", mark: "Pl" },
      { name: "Streamlit", level: "using", mark: "St" },
    ],
  },
  {
    id: "ai",
    index: "C",
    title: "AI & Machine Learning",
    blurb: "Models, experiments and the theory behind them.",
    skills: [
      { name: "Scikit-learn", level: "learning", mark: "Sk" },
      { name: "TensorFlow", level: "learning", mark: "Tf" },
      { name: "PyTorch", level: "learning", mark: "Pt" },
      { name: "Machine Learning", level: "learning", mark: "ML" },
      { name: "Data Science", level: "learning", mark: "DS" },
    ],
  },
  {
    id: "dev",
    index: "D",
    title: "Development & Tools",
    blurb: "Shipping interfaces and the workflow around them.",
    skills: [
      { name: "React", level: "using", mark: "Re" },
      { name: "Next.js", level: "using", mark: "Nx" },
      { name: "HTML", level: "using", mark: "Ht" },
      { name: "CSS", level: "using", mark: "Cs" },
      { name: "Node.js", level: "learning", mark: "No" },
      { name: "Git", level: "using", mark: "Gt" },
      { name: "GitHub", level: "using", mark: "Gh" },
    ],
  },
];
