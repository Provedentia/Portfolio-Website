export const links = {
  email: "suhaibaden@u.northwestern.edu",
  phone: "+16128067488",
  phoneDisplay: "(612) 806-7488",
  github: "https://github.com/Provedentia",
  linkedin: "https://www.linkedin.com/in/suhaibaden/",
  resume: "/resume.pdf",
};

export interface Experience {
  company: string;
  role: string;
  team?: string;
  location?: string;
  start: string;
  end: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export const experiences: Experience[] = [
  {
    company: "Amazon",
    role: "Software Development Engineer Intern",
    team: "Alexa",
    start: "Jun 2026",
    end: "Aug 2026",
    summary: "Shipped a distributed rate throttler to production across Alexa services at 10,000+ TPS.",
    bullets: [
      "Launched a distributed rate throttler to production, coordinating request limits across Alexa services at 10,000+ TPS.",
      "Built a self-service harness that automates throttler onboarding, cutting team setup from 3–4 days to 3–4 hours (~10x).",
      "Migrated a legacy logging service and pruned high-cost, latency-heavy logs from Alexa's production request path.",
      "Reduced latency of Alexa's batched LLM expert calls by profiling the critical path and removing blocking work.",
    ],
    tags: ["Distributed Systems", "Rate Limiting", "Performance", "LLM Infrastructure"],
  },
  {
    company: "MAGICS Lab, Northwestern",
    role: "Undergraduate Researcher",
    location: "Evanston, IL",
    start: "Mar 2025",
    end: "Present",
    summary: "Extending a diffusion model for antibody generation to peptide therapeutics.",
    bullets: [
      "Extending a NeurIPS-submitted diffusion model for antibody generation to peptide therapeutics.",
      "Developing planner and evaluator models that set generation parameters and score candidate sequences.",
    ],
    tags: ["Diffusion Models", "PyTorch", "Protein Design"],
  },
  {
    company: "Northwestern University",
    role: "Teaching Assistant",
    team: "CS 349: Machine Learning",
    location: "Evanston, IL",
    start: "Sep 2025",
    end: "Present",
    summary: "TA for 100+ students; wrote exam questions and built autograding for assignments.",
    bullets: [
      "Support 100+ students through lectures, office hours, and debugging help on ML coding assignments.",
      "Wrote exam questions and built automated grading infrastructure for course programming assignments.",
    ],
    tags: ["Machine Learning", "Python", "Autograding"],
  },
  {
    company: "R&D Venture Studio",
    role: "Machine Learning Intern",
    location: "Remote",
    start: "Sep 2025",
    end: "Dec 2025",
    summary: "Built hybrid retrieval, a RAG pipeline, and an ad spend model with an LLM agent for client companies.",
    bullets: [
      "Embedded with client companies on ML projects spanning retrieval systems, ad spend optimization, and agentic workflows.",
      "Built hybrid BM25 + dense retrieval with LangChain and ChromaDB, and a RAG pipeline served with Docker and Celery.",
      "Built an XGBoost ad spend model paired with an LLM agent that evaluates campaigns and recommends changes.",
    ],
    tags: ["RAG", "LangChain", "ChromaDB", "XGBoost", "Docker"],
  },
  {
    company: "Wise Home Healthcare",
    role: "Software Engineering Intern",
    location: "Minneapolis, MN",
    start: "Jun 2025",
    end: "Aug 2025",
    summary: "Built fault-tolerant ETL pipelines that replaced manual data entry for healthcare claims.",
    bullets: [
      "Built automated ETL pipelines ingesting EVV logs over SFTP, replacing manual data entry and accelerating claims.",
      "Implemented retry logic and dead-letter queuing with Redis for fault-tolerant recovery from API and network failures.",
    ],
    tags: ["Python", "ETL", "Redis"],
  },
  {
    company: "EcoEats",
    role: "Team Lead",
    location: "Evanston, IL",
    start: "Sep 2024",
    end: "May 2025",
    summary: "Led a team of 4 building a computer vision inventory system.",
    bullets: [
      "Led a team of 4 building a computer vision inventory system for product identification and demand forecasting.",
    ],
    tags: ["Computer Vision", "Forecasting", "Leadership"],
  },
  {
    company: "Jane Street",
    role: "Academy of Math and Programming",
    location: "New York, NY",
    start: "Jun 2024",
    end: "Aug 2024",
    summary: "Placed 3rd of 50 teams in an electronic trading competition.",
    bullets: [
      "Selective program in probability, game theory, and programming.",
      "Placed 3rd of 50 teams in an electronic trading competition with a Python trading bot ($10M+ simulated PnL).",
    ],
    tags: ["Python", "Trading", "Probability"],
  },
];

export interface Project {
  title: string;
  kicker: string;
  year: string;
  description: string;
  short: string;
  stack: string[];
  href: string;
  video?: string;
  stat?: { value: string; label: string };
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "ML Inference Server",
    kicker: "Systems",
    year: "2026",
    description:
      "An HTTP/1.1 inference server written from raw POSIX sockets in C++17, no frameworks. A lock-free MPMC queue (Vyukov) gives 2x lower latency than mutex-based queues, and an adaptive size/timeout batcher runs on edge-triggered kqueue I/O with cache-line padding to remove false sharing.",
    short: "HTTP/1.1 inference server in C++17 on raw POSIX sockets, with a lock-free MPMC queue and an adaptive request batcher.",
    stack: ["C++17", "POSIX Sockets", "kqueue", "Lock-free", "Python"],
    href: "https://github.com/Provedentia/inference_server",
    stat: { value: "21,000", label: "req/s at 12 ms p99" },
    featured: true,
  },
  {
    title: "Thrivable",
    kicker: "1st Place · KatyYouthHacks",
    year: "2025",
    description:
      "Point a camera at a product and get its carbon footprint. A computer vision pipeline (Google Cloud Vision with an OCR fallback) extracts product data, web scraping and LLaMA 3 fill in the gaps, and EPA datasets turn it into an impact score.",
    short: "Snap a photo of a product and get its carbon footprint, using Cloud Vision, LLaMA 3, and EPA datasets.",
    stack: ["React", "Express", "PostgreSQL", "Cloud Vision", "LLaMA 3"],
    href: "https://devpost.com/software/thrivable",
    video: "https://www.youtube.com/embed/TwgGIPdzIkY",
    featured: true,
  },
  {
    title: "Nimbus",
    kicker: "Personal finance",
    year: "2025",
    description:
      "A personal finance app that aggregates bank accounts through the Teller API, streams live transactions over WebSockets, and uses an LLM for budgeting insights on top of a multi-account PostgreSQL schema.",
    short: "Personal finance app that aggregates bank accounts, streams live transactions, and gives LLM budgeting insights.",
    stack: ["React", "Node.js", "PostgreSQL", "Teller", "WebSockets"],
    href: "https://github.com/Provedentia/Nimbus",
    video: "https://www.youtube.com/embed/FspQ-tqK6ok",
    featured: true,
  },
  {
    title: "Electronic Trading Bot",
    kicker: "3rd of 50 · Jane Street AMP",
    year: "2024",
    description:
      "A Python bot trading commodities against other teams' algorithms in a live electronic market simulation.",
    short: "Python bot that traded against other teams' algorithms in a live market simulation.",
    stack: ["Python"],
    href: "https://github.com/Provedentia/Electronic-Trading-Bot",
    stat: { value: "$10M+", label: "simulated PnL" },
    featured: true,
  },
  {
    title: "AI Pull Request Reviewer",
    kicker: "Dev tools",
    year: "2025",
    description:
      "A GitHub webhook bot that posts inline LLM code review comments on pull requests.",
    short: "GitHub bot that posts inline LLM code review comments.",
    stack: ["FastAPI", "httpx", "Docker"],
    href: "https://github.com/Provedentia/AI-Pull-Request-Reviewer-",
  },
  {
    title: "DevLog Radar",
    kicker: "Dev tools",
    year: "2025",
    description:
      "Compiles GitHub commits and LeetCode submissions into tagged, grouped daily developer logs.",
    short: "Turns GitHub and LeetCode activity into daily dev logs.",
    stack: ["FastAPI", "PostgreSQL", "Cron"],
    href: "https://github.com/Provedentia/DevLog-Radar",
  },
  {
    title: "Wordle Ladder",
    kicker: "Game",
    year: "2024",
    description:
      "Wordle mechanics with ladder-style progression, multiple levels, a hint system, and a solver.",
    short: "Wordle with ladder progression, hints, and a solver.",
    stack: ["Python"],
    href: "https://github.com/Provedentia/Wordle-Ladder",
  },
  {
    title: "CTA Bus Tracker",
    kicker: "Transit",
    year: "2024",
    description:
      "Real-time Chicago bus predictions, route maps, and nearby stops from the CTA API.",
    short: "Real-time Chicago bus predictions from the CTA API.",
    stack: ["C++"],
    href: "https://github.com/Provedentia/Bus-Trackerr",
  },
];

export const skills = [
  { label: "Languages", items: ["Python", "Java", "C++", "JavaScript", "TypeScript", "SQL"] },
  { label: "ML & Data", items: ["PyTorch", "Scikit-Learn", "XGBoost", "LangChain", "ChromaDB", "NumPy", "Pandas", "Taichi"] },
  { label: "Infrastructure", items: ["AWS Lambda", "Google Cloud", "Docker", "Redis", "Celery", "PostgreSQL", "FastAPI", "React", "Node.js", "Git"] },
];
