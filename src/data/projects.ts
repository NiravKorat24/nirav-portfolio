/**
 * Projects shown on the home page, /projects and /projects/[slug].
 *
 * Honesty rules for this file:
 *  - `status` must reflect reality: Completed, In Development, Prototype or Concept.
 *  - Leave `github` / `demo` as "" when there is no public link. The page then shows a clearly
 *    marked placeholder instead of an invented URL.
 *  - Strings starting with "[PLACEHOLDER" are rendered with a "to be replaced" style.
 */

export type ProjectStatus = "Completed" | "In Development" | "Prototype" | "Concept";

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  status: ProjectStatus;
  year: string;
  summary: string;
  /** "Built with" for real projects, "Planned stack" for concepts. */
  stackLabel: "Built with" | "Planned stack";
  stack: string[];
  /** Visual theme for the generated cover artwork. */
  cover: {
    variant: "market" | "estate" | "voice" | "parking" | "restaurant" | "inventory";
    image?: { src: string; alt: string };
  };
  problem: string;
  objective: string;
  solution: string;
  features: { title: string; description: string }[];
  screenshots: { src: string; alt: string; caption: string }[];
  architecture?: { layer: string; detail: string }[];
  challenges: string[];
  learnings: string[];
  github: string;
  demo: string;
  /** Button text for `demo`. Defaults to "Live demo". */
  demoLabel?: string;
  note?: string;
};

export const projectsIntro = {
  label: "02 / SELECTED WORK",
  heading: "Things I've been building.",
  subtitle:
    "Experiments, ideas and products at the intersection of technology and real-world problems.",
};

export const projects: Project[] = [
  {
    slug: "financial-market-intelligence",
    index: "01",
    title: "Financial Market Intelligence",
    category: "FinTech / Data Science",
    status: "In Development",
    year: "2026",
    summary:
      "A Python-powered financial market analysis application designed to explore stock market data, calculate important financial metrics and visualize market trends.",
    stackLabel: "Built with",
    stack: ["Python", "Pandas", "NumPy", "Plotly", "Streamlit", "yfinance", "pytest"],
    cover: {
      variant: "market",
      image: {
        src: "/images/projects/financial-market-intelligence/stock-analysis-dark.webp",
        alt: "Dark-mode stock analysis page of the Financial Market Intelligence dashboard with a price chart and indicator cards",
      },
    },
    problem:
      "Historical market data for Indian (NSE) stocks is easy to download but hard to make sense of. Returns, risk, indicators and comparisons usually live in scattered spreadsheets or paid tools.",
    objective:
      "Build one transparent analytics tool that turns raw price history into clear metrics, charts and plain-language trend readings, without pretending to predict the future.",
    solution:
      "A layered Python platform: a data layer that fetches, cleans and caches prices; an analysis layer for returns, risk, indicators, correlation and backtests; and a Streamlit dashboard with Plotly charts on top. It is a historical analytics tool, not a trading bot.",
    features: [
      { title: "Historical data collection", description: "Daily or weekly OHLCV history for NSE stocks and indices, cleaned, validated and cached on disk." },
      { title: "Returns calculation", description: "Simple, log and cumulative returns, CAGR, best and worst days and share of positive days." },
      { title: "Volatility & risk", description: "Annualised and rolling volatility, Sharpe ratio, max drawdown with peak, trough and recovery dates." },
      { title: "Moving averages", description: "SMA 20/50/200 and EMA 20, with golden and death cross detection." },
      { title: "Technical indicators", description: "RSI 14, MACD (12, 26, 9), Bollinger Bands (20, 2) and ATR 14." },
      { title: "Correlation matrix", description: "Return correlations, rolling correlation and beta against NIFTY 50." },
      { title: "Interactive dashboard", description: "Pages for stock analysis, risk and returns, comparison, a stock screener and a strategy lab." },
      { title: "Market trend analysis", description: "A rule-based trend label from six indicator votes, each with its reason shown." },
    ],
    screenshots: [
      {
        src: "/images/projects/financial-market-intelligence/stock-analysis-dark.webp",
        alt: "Stock analysis page in dark mode",
        caption: "Stock analysis page, dark theme.",
      },
      {
        src: "/images/projects/financial-market-intelligence/home-light.webp",
        alt: "Dashboard home page in light mode with a NIFTY 50 snapshot",
        caption: "Home page with NIFTY 50 snapshot, light theme.",
      },
    ],
    architecture: [
      { layer: "Data", detail: "Provider interface (Yahoo Finance), cleaning and validation, Parquet disk cache, full NSE + BSE stock list." },
      { layer: "Analysis", detail: "Returns, risk, indicators, comparison, correlation, trend summary, screener and backtest engine." },
      { layer: "Visualization", detail: "Plotly chart builders with a shared light/dark theme, kept free of UI code." },
      { layer: "Dashboard", detail: "Streamlit multipage app with cached loaders and a small design system." },
      { layer: "Quality", detail: "Offline test suite and lint on every push through GitHub Actions." },
    ],
    challenges: [
      "Market data has gaps, splits and partial live bars, so a dedicated cleaning and validation step runs before any metric is computed.",
      "Repeated downloads are slow and rate-limited, which led to an on-disk cache with sensible expiry around NSE market hours.",
      "Keeping the dashboard testable meant separating calculations and charts from Streamlit entirely.",
    ],
    learnings: [
      "Designing a codebase in layers makes it far easier to add new pages and data sources later.",
      "Financial metrics need careful definitions (adjusted vs raw close, returns vs prices) to be trustworthy.",
      "Writing offline tests with sample data keeps CI reliable even when the data provider is not.",
    ],
    github: "",
    demo: "https://financial-market-intelligence-ojav4qnbtqmunc8awaacdz.streamlit.app",
    // Repo is private: set `github` to its URL once it is public.
    note: "The source code is in a private repository for now.",
  },
  {
    slug: "s-app",
    index: "02",
    title: "S-App",
    category: "Real Estate Technology / Business Operations",
    status: "In Development",
    year: "2026",
    summary:
      "A private project, inventory and sales platform for Silvassa Group, with a web portal and a mobile app that share one live view of every building and unit.",
    stackLabel: "Built with",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "React Native", "Expo", "Three.js", "Tailwind CSS"],
    cover: { variant: "inventory" },
    problem:
      "A real estate group sells many units across several projects through many people. Everyone needs the same answer to which flats are available, and two people must never be able to sell the same one.",
    objective:
      "Give admins, partners and team members one private system for projects, unit inventory, buyers and sharing, where each person sees only what their role allows.",
    solution:
      "A Next.js web portal and an Expo mobile app on a shared Supabase backend. Access rules and booking logic live in the PostgreSQL database itself, so both apps follow the same rules.",
    features: [
      { title: "Role-based access", description: "Admin, partner and user roles, with per-project permissions for partners." },
      { title: "Unit inventory", description: "Floors and units generated from building settings, with bulk edits and unit search." },
      { title: "Interactive 3D site view", description: "Towers drawn from the inventory, with units coloured by status and clickable." },
      { title: "Bookings & buyers", description: "Reserve, sell and cancel units, with co-applicants, payment status and private buyer documents." },
      { title: "WhatsApp sharing", description: "Share project and unit details built from real data, with message templates and a share history." },
      { title: "Expiring brochure links", description: "Short links to shareable brochures that stop working after seven days." },
      { title: "Dashboards & reports", description: "Inventory, booking, buyer and share reports with CSV, Excel and PDF downloads." },
      { title: "Activity log", description: "Changes to business records are logged with the person who made them." },
    ],
    screenshots: [],
    architecture: [
      { layer: "Web portal", detail: "Next.js App Router portal used by all three roles, hosted on Vercel." },
      { layer: "Mobile app", detail: "React Native and Expo app for projects, inventory, the 3D view and sharing." },
      { layer: "Shared code", detail: "One TypeScript package for the types, form rules and share messages used by both apps." },
      { layer: "Backend", detail: "Supabase with PostgreSQL, sign-in, row-level security and private file storage." },
      { layer: "Quality", detail: "Type checks, lint, database permission tests and end-to-end browser tests in GitHub Actions." },
    ],
    challenges: [
      "Two people can try to book the same flat at once, so each booking locks the unit in the database before changing it.",
      "Hiding buttons does not protect data, so permissions are enforced by row-level security in the database.",
      "The web portal and mobile app need to behave the same way, which led to a shared package for types and form rules.",
    ],
    learnings: ["[PLACEHOLDER: add what you learned while building S-App.]"],
    github: "",
    demo: "https://silvassa-connect.vercel.app/dashboard",
    demoLabel: "Open S-App (sign-in required)",
    note: "S-App is a private system for Silvassa Group. The link opens its sign-in page, and the source code is in a private repository.",
  },
  {
    slug: "estate-frame",
    index: "03",
    title: "Estate Frame",
    category: "Real Estate Technology / Creative Studio",
    status: "In Development",
    year: "2026",
    summary:
      "A real estate creative studio focused on transforming property marketing through modern websites, AI-generated content, digital experiences and visual storytelling.",
    stackLabel: "Built with",
    stack: ["Next.js", "React", "JavaScript", "HTML & CSS", "AI creative tools"],
    cover: { variant: "estate" },
    problem:
      "Many real estate developers still market projects with static brochures and dated websites, which makes it hard for buyers to understand a project and for developers to capture serious leads.",
    objective:
      "Help property developers present their projects through modern websites, compelling visuals and digital experiences that make buyers want to know more.",
    solution:
      "Estate Frame is an evolving studio initiative that combines web development, AI-assisted content creation and visual storytelling into marketing packages for real estate projects.",
    features: [
      { title: "Real estate websites", description: "Modern, fast project and company websites for developers." },
      { title: "Property marketing campaigns", description: "Digital campaigns built around a project's story." },
      { title: "AI-generated content", description: "AI-assisted visuals and copy to speed up creative production." },
      { title: "Project showcase pages", description: "Dedicated pages presenting amenities, layouts and locations." },
      { title: "Interactive visualizations", description: "Exploring interactive ways to present properties online." },
      { title: "Lead-generation concepts", description: "Enquiry flows designed to turn visitors into conversations." },
    ],
    screenshots: [],
    challenges: ["[PLACEHOLDER: add the real challenges you have faced while building Estate Frame.]"],
    learnings: ["[PLACEHOLDER: add what you have learned so far.]"],
    github: "",
    demo: "",
    note: "Estate Frame is a business initiative that is still evolving, not a finished software product.",
  },
 
  {
    slug: "smart-parking",
    index: "04",
    title: "Smart Parking SaaS",
    category: "AI / IoT / SaaS",
    status: "Concept",
    year: "2026",
    summary:
      "A smart parking and visitor management platform concept designed to improve parking operations, visitor tracking and security management.",
    stackLabel: "Planned stack",
    stack: ["Next.js", "Python", "QR codes", "IoT sensors", "Computer vision"],
    cover: { variant: "parking" },
    problem:
      "Residential societies, offices and campuses often manage parking and visitors with paper registers, which is slow at the gate and gives security teams little visibility.",
    objective:
      "Design a SaaS platform that digitises visitor entry and parking so operators, security staff and admins share one live view.",
    solution:
      "A concept for a multi-tenant platform with QR-based entry, a visitor register, parking slot management and dashboards for security and admins.",
    features: [
      { title: "Parking management", description: "Track slots, allocations and occupancy." },
      { title: "Visitor registration", description: "Pre-register or register visitors at the gate." },
      { title: "QR-based entry", description: "Fast check-in and check-out with QR passes." },
      { title: "Security dashboard", description: "A live view of who is inside and where." },
      { title: "Vehicle tracking", description: "Log vehicle entries and exits." },
      { title: "Admin & operator interfaces", description: "Separate roles with their own tools." },
      { title: "SaaS management", description: "Multiple sites managed from one platform." },
    ],
    screenshots: [],
    challenges: ["[PLACEHOLDER: add challenges once you start building.]"],
    learnings: ["[PLACEHOLDER: add learnings once you start building.]"],
    github: "",
    demo: "",
    note: "This is a concept. The stack listed is the planned approach, not a finished implementation.",
  },
 
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const isPlaceholder = (text: string) => text.startsWith("[PLACEHOLDER");
