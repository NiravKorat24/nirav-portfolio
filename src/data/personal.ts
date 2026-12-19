/**
 * Personal details used across the site.
 * Everything a visitor reads about Nirav comes from this file, so edit here first.
 */
export const personal = {
  name: "Nirav Korat",
  shortName: "Nirav",
  location: "India",
  roles: [
    "B.Tech ICT Student",
    "AI/ML Enthusiast",
    "Aspiring Data Scientist",
    "Financial Technology Enthusiast",
    "Software & Product Developer",
    "Technology Entrepreneur",
  ],
  education: {
    degree: "Bachelor of Technology in Information and Communication Technology",
    short: "B.Tech ICT",
    graduation: 2028,
  },
  taglinePrimary: "Ideas into Intelligence. Technology into Reality.",
  taglineSecondary: "Building at the intersection of AI, Finance & Technology.",
  positioning: "AI + FINANCE + TECHNOLOGY",

  /**
   * Site URL used for canonical links, sitemap and Open Graph.
   * PLACEHOLDER: replace with your real domain once deployed (or set NEXT_PUBLIC_SITE_URL).
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nirav-portfolio.vercel.app",

  /**
   * Resume file served from /public. PLACEHOLDER: replace public/resume.pdf with your real resume.
   */
  resumePath: "/resume.pdf",

  /**
   * Portrait for the About section. Leave null to show the abstract visual instead.
   * To add one, put an image in public/images/ and set e.g. "/images/portrait.webp".
   */
  portrait: null as string | null,
} as const;

export const hero = {
  label: "PORTFOLIO / 2026",
  greeting: "Hi, I'm Nirav Korat.",
  heading: "I build intelligent digital experiences.",
  description: "Exploring AI, Finance and Technology to turn ideas into meaningful products.",
  meta: ["AI / FINANCE / TECHNOLOGY", "BASED IN INDIA", "B.TECH ICT / CLASS OF 2028"],
};

export const about = {
  label: "01 / ABOUT",
  heading: "Curiosity drives what I build.",
  paragraphs: [
    "I'm a B.Tech ICT student interested in building technology-driven solutions.",
    "My interests span artificial intelligence, financial markets and modern software development.",
    "I enjoy experimenting with new technologies, developing practical projects and exploring how intelligent systems can solve real-world problems.",
    "For me, technology is not just about writing code. It's about understanding problems, exploring possibilities and building useful solutions.",
  ],
  interests: [
    {
      title: "AI & Machine Learning",
      description: "Exploring intelligent systems, machine learning and automation.",
      icon: "brain",
    },
    {
      title: "Finance & Data",
      description: "Exploring financial markets, analytical systems and data-driven insights.",
      icon: "chart",
    },
    {
      title: "Software & Technology",
      description: "Building digital experiences, applications and technology products.",
      icon: "code",
    },
  ],
} as const;

export const contact = {
  label: "06 / LET'S CONNECT",
  heading: "Have an idea? Let's build something meaningful.",
  description:
    "I'm always interested in exploring innovative ideas, collaborating on technology projects and connecting with people who enjoy building meaningful things.",
};
