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
      "Built a collaborative code editor using Next.js, Yjs and WebSockets, with real-time synchronization through CRDT-based conflict resolution.",
      "Developed a containerized FastAPI execution service in Python for secure, sandboxed code execution.",
      "Integrated CodeMirror and accessibility enhancements, with Docker Compose orchestrating the services for a scalable developer experience.",
    ],
    github: "https://github.com/sailanka02/CodeDocs",
  },
  {
    slug: "polyglot-ai",
    title: "Polyglot.ai",
    tagline: "Semantic code search engine",
    category: "AI · Search",
    stack: ["FastAPI", "SQLite FTS5", "Vector embeddings", "GPT-4", "Docker"],
    description:
      "A local generative-AI search engine for codebases that combines keyword and semantic search with LLM summaries of the results.",
    highlights: [
      "Built an AI-powered code search engine using FastAPI, SQLite FTS5 (BM25), vector embeddings and GPT-4, enabling semantic and keyword retrieval across multi-language codebases.",
      "Designed a retrieval pipeline that chunks source files, generates embeddings, extracts metadata and performs low-latency relevance ranking.",
      "Implemented LLM-powered summarization and containerized deployment with Docker to speed up code understanding.",
    ],
    github: "https://github.com/sailanka02/Polyglot.ai",
  },
  {
    slug: "safestreets",
    title: "SafeStreets",
    tagline: "Intelligent crime-aware routing app",
    category: "Full-stack · Data",
    stack: ["Python", "Google Maps API", "JavaScript", "Swift", "Pandas"],
    description:
      "A routing app that steers people away from high-crime areas, letting them choose between Good, OK and Bad routes.",
    highlights: [
      "Developed a navigation app that dynamically re-weights routes using real-time Google Maps API data and crime risk scores.",
      "Built an NLP pipeline that applies sentiment and relevance analysis to crime reports, turning unstructured text into geospatial risk metrics.",
      "Implemented graph-based pathfinding algorithms in Python and a cross-platform client in JavaScript, HTML/CSS and Swift.",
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
