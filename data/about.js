export const experience = [
  {
    company: "Macy's Tech",
    role: "Software Engineer",
    period: "May 2025 – Present",
    year: "2025",
    points: [
      "Own and enhance 2 enterprise ML models used by Marketing, Paid Media, Direct Mail and Merchandising teams, as the primary engineer for production support, troubleshooting and feature development.",
      "Manage training and scoring pipelines for customer propensity models that predict purchase likelihood, expected spend and preferred purchasing channel, generating predictions for 1M+ customers across 50+ annual retail events.",
      "Develop and maintain ML workflows on Vertex AI, PySpark, BigQuery, GCS and Python for model training, scoring, deployment and production support.",
      "Built a fully automated Monthly Replenishment pipeline with Python, BigQuery, GCS and Control-M, cutting a 3–4 hour manual process to under 10 minutes while analyzing purchasing patterns across 10K+ products.",
    ],
  },
  {
    company: "True Frontier Inc.",
    role: "Full Stack Developer Intern",
    period: "Aug 2024 – May 2025",
    year: "2024",
    points: [
      "Engineered an NLP pipeline reaching 85% detection accuracy using RAG, transformer models and Marqo vector search across 50k+ behavioral and linguistic scam indicators.",
      "Built a voice-based scam detection platform using VOIP, Whisper and retrieval-augmented inference to process and analyze 100+ simulated scam calls, reducing inference latency by 2 seconds per request.",
      "Developed and deployed a Flask analytics dashboard on Google Cloud Platform with real-time scam metrics and alerts, reducing manual monitoring by 70%.",
    ],
  },
  {
    company: "Macy's Tech",
    role: "Software Engineer Intern",
    period: "Jun 2024 – Aug 2024",
    year: "2024",
    points: [
      "Increased automated test coverage from 70% to 90% across 2 Java-based delivery systems using SonarQube, Jenkins and 200+ Java & JSON test cases.",
      "Validated critical business logic and edge cases with Mockito and assertion frameworks across production delivery workflows.",
      "Deployed automated tests to production environments, reducing regression defects by 20% and improving system stability.",
    ],
  },
  {
    company: "WellMed / UnitedHealth Group",
    role: "Developer Intern",
    period: "May 2023 – Aug 2023",
    year: "2023",
    points: [
      "Developed a secure ASP.NET file-sharing platform used daily by 50+ employees, cutting file transfer time by 80%.",
      "Located and resolved issues in 20+ SSIS packages and SQL Server jobs to keep customer data pipelines reliable.",
      "Resolved 75+ ServiceNow tickets, coordinating across teams to meet SLAs and maintain delivery velocity.",
    ],
  },
];

export const services = [
  {
    title: "Machine Learning in Production",
    description:
      "Training, scoring and supporting ML models that marketing and merchandising teams rely on, from pipeline to deployment to production support.",
    tags: ["Vertex AI", "PySpark", "BigQuery", "Scikit-Learn"],
  },
  {
    title: "Data Pipelines & Automation",
    description:
      "Turning slow, manual processes into automated pipelines, like a 3–4 hour monthly job that now runs in under 10 minutes.",
    tags: ["Python", "BigQuery", "GCS", "Dataproc", "Control-M"],
  },
  {
    title: "AI & Retrieval",
    description:
      "RAG, transformers and vector search: a scam-detection pipeline at 85% accuracy and a semantic code search engine.",
    tags: ["RAG", "Transformers", "Whisper", "Marqo", "GPT-4"],
  },
  {
    title: "Backend & Full-stack",
    description:
      "APIs and web apps end to end: FastAPI and Flask services, React and Next.js frontends, containerized with Docker.",
    tags: ["FastAPI", "Flask", "Next.js", "React", "Docker"],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "Java", "JavaScript", "C++", "C#", "SQL", "Swift", "HTML/CSS", "C", "Assembly"],
  },
  {
    group: "AI/ML & Data",
    items: ["PySpark", "Pandas", "NumPy", "Scikit-Learn", "RAG", "Transformers", "Whisper", "Marqo", "Model Training & Scoring"],
  },
  {
    group: "Cloud & Data Platforms",
    items: ["GCP", "Vertex AI", "BigQuery", "GCS", "Dataproc", "AWS", "Docker", "Firebase"],
  },
  {
    group: "Web & Backend",
    items: ["React.js", "Next.js", "FastAPI", "Flask"],
  },
  {
    group: "Tools",
    items: ["GitHub", "GitLab", "Jenkins", "SonarQube", "Dynatrace", "Control-M", "Postman", "ServiceNow", "VS Code", "MATLAB", "Xcode"],
  },
];

export const education = {
  school: "Texas A&M University",
  degree: "B.S. in Electronics Engineering",
  focus: "Software & Systems focused",
  period: "Aug 2021 – May 2025",
  coursework: [
    "Data Structures & Algorithms",
    "Discrete Structures for Computing",
    "Program Design & Concepts",
    "Embedded Systems Software Development",
    "Microcontroller Architecture",
    "OS & Computer Systems",
  ],
};

export const certifications = [
  "Google Cloud Associate Cloud Engineer",
  "AWS Certified Cloud Practitioner",
  "Andrew Ng Machine Learning Specialization",
];

export const awards = [
  { title: "Aggies Invent AI", place: "1st place" },
  { title: "TAMUhack", place: "3rd place" },
  { title: "Aggies Invent VetSci", place: "3rd place" },
  { title: "NSF I-Corps", place: "$5,000 award" },
];
