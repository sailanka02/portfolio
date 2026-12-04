// `image` is optional; projects without one get a generated cover.
export const projects = [
  {
    slug: "codedocs",
    title: "CodeDocs",
    tagline: "Real-time collaborative code editor",
    category: "Full-stack · Real-time",
    stack: ["Next.js", "Yjs", "WebSockets", "FastAPI", "Docker"],
    description:
      "A browser-based code editor where multiple people edit the same file at once, with a sandboxed service that runs the code.",
    highlights: [
      "Built a real-time code editor using Next.js, Yjs and WebSockets, enabling seamless multi-user collaboration.",
      "Developed a containerized FastAPI execution service in Python for sandboxed code running and scalable backend operations.",
      "Integrated CodeMirror with ARIA landmarks and keyboard navigation for full accessibility and responsive UX.",
      "Containerized the frontend, backend and execution layers with Docker Compose for reproducible development and efficient networking.",
    ],
    github: "https://github.com/sailanka02",
  },
  {
    slug: "polyglot-ai",
    title: "Polyglot.ai",
    tagline: "AI-powered code search engine",
    category: "AI · Search",
    stack: ["FastAPI", "SQLite FTS5", "GPT-4", "Docker"],
    description:
      "A local generative-AI search engine for codebases that combines keyword and semantic search with LLM summaries of the results.",
    highlights: [
      "Developed a local Gen AI code search engine using FastAPI, SQLite FTS5 (BM25) and GPT-4, supporting semantic and keyword search across thousands of files.",
      "Built a scalable indexing pipeline for multi-language codebases with sub-second query latency and a clean browser UI for on-demand reindexing.",
      "Integrated LLM-powered summarization for concise result explanations, improving codebase navigation and onboarding.",
      "Packaged the system with Docker for portable, reproducible deployments.",
    ],
    github: "https://github.com/sailanka02",
  },
  {
    slug: "safestreets",
    title: "SafeStreets",
    tagline: "Crime-aware routing app",
    category: "Full-stack · Data",
    stack: ["Python", "Google Maps API", "JavaScript", "Swift", "Pandas"],
    description:
      "A routing app that steers people away from high-crime areas, letting them choose between Good, OK and Bad routes.",
    highlights: [
      "Engineered a routing app that navigates users away from high-crime areas using real-time Google Maps API data.",
      "Built a data pipeline applying sentiment and relevance analysis to crime reports and scoring regions to influence routing.",
      "Implemented Python-based pathfinding algorithms to re-weight routes by crime severity and proximity.",
      "Developed a cross-platform interface (JavaScript, HTML/CSS, Swift) and deployed on Ubuntu with Pandas-driven spatial aggregation.",
    ],
    image: "/assets/work/thumb1.png",
    live: "https://devpost.com/software/safeside",
    github: "https://github.com/sailanka02",
  },
  {
    slug: "safebet",
    title: "SafeBet",
    tagline: "Invest in ideas from day one",
    category: "Full-stack",
    stack: ["Next.js", "Tailwind CSS", "Node.js"],
    description:
      "SafeBet connects college students with investors and developers, who can back an idea from day one in exchange for a share of the business by offering services or money.",
    highlights: [],
    image: "/assets/work/safebet.png",
    live: "https://devpost.com/software/safebet-txnsqh",
    github: "https://github.com/sailanka02/SafeBet",
  },
  {
    slug: "wellmed-file-watcher",
    title: "WellMed File Watcher",
    tagline: "Internal file-sharing platform",
    category: "Enterprise · Internal tool",
    stack: ["ASP.NET", "C#", "SQL Server"],
    description:
      "A secure file-sharing platform built during my internship at WellMed/UnitedHealth Group. Users with permissions can force file sharing without a Control-M request. It's a private internal application, so there are no screenshots.",
    highlights: [
      "Developed a secure ASP.NET file-sharing platform used daily by 50+ employees.",
      "Streamlined collaboration and cut file transfer time by 80%.",
    ],
    github: "https://github.com/sailanka02/WellMedFileWatcher",
  },
  {
    slug: "ai-stock-bot",
    title: "AI Stock Bot",
    tagline: "Predictive trading bot",
    category: "Data · ML",
    stack: ["Python", "Machine Learning", "REST APIs"],
    description:
      "An AI-driven stock trading bot that analyzes market trends and executes trades based on predictive models, using API integrations for real-time data.",
    highlights: [],
    image: "/assets/work/stockbot.png",
    github: "https://github.com/sailanka02/AIStockBot",
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    tagline: "The site you're looking at",
    category: "Frontend · Motion",
    stack: ["Next.js", "React", "Tailwind CSS", "GSAP", "Motion"],
    description:
      "My personal site: static Next.js with view transitions between pages, GSAP scroll animations and Lenis smooth scrolling.",
    highlights: [],
    image: "/assets/work/portpic.png",
    live: "https://saiprashanthlanka.com",
    github: "https://github.com/sailanka02/portfolio",
  },
].map((project, i) => ({ ...project, num: String(i + 1).padStart(2, "0") }));

export const getProject = (slug) => projects.find((p) => p.slug === slug);
