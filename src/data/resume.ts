export type Link = { label: string; href: string };

export type EducationItem = {
  degree: string;
  institution: string;
  location?: string;
  period?: string;
  meta?: string;
};

export type CertificationItem = {
  title: string;
  issuer?: string;
  issued?: string;
  expires?: string;
  /** True when the expiry date has already passed. */
  expired?: boolean;
  /** Real verification ID from the certificate (roll no, Credly code, etc.). */
  credentialId?: string;
  /** Optional prefix for the ID; defaults to "ID". */
  credentialVia?: string;
  link?: string;
};

export type ExperienceItem = {
  title: string;
  org: string;
  location?: string;
  start?: string;
  end?: string;
  bullets: string[];
};

export type ProjectItem = {
  title: string;
  stack: string[];
  bullets: string[];
  repo?: string;
  demo?: string;
  image?: string;
  tags?: string[];
  featured?: boolean;
};

export type HonorHighlight = { label: string; value: string };

export type HonorItem = {
  title: string;
  issuer?: string;
  date?: string;
  description: string;
  highlights?: HonorHighlight[];
  tags?: string[];
  link?: string;
};

export type LeadershipStat = { label: string; value: string };

export type LeadershipItem = {
  title: string;
  role?: string;
  org?: string;
  timeframe?: string;
  location?: string;
  description: string;
  bullets?: string[];
  impact?: LeadershipStat[];
  tags?: string[];
  link?: string;
};

export const profile = {
  name: "Pragadeeswaran K",
  role: "AI/ML Engineer",
  location: "Tamil Nadu, IN & Edinburgh, UK",
  timezone: "IST (UTC+05:30) & GMT/BST",
  email: "pragadees1323@gmail.com",
  phone: "+44 7344 733803",
  phoneSecondary: "+91 99436 92130",
  phoneUK: "+44 7344 733803",
  phoneIN: "+91 99436 92130",
  github: "https://github.com/Pragadees15",
  sourceRepo: "https://github.com/Pragadees15/personal-portfolio",
  linkedin: "https://www.linkedin.com/in/pragadees15/",
  // Short tagline for hero
  tagline: "Designing human-centered AI: quick to launch, effortless to trust.",
  summary:
    "AI/ML engineer passionate about turning research into reliable, usable products. I work across computer vision, deep learning, reinforcement learning, and agentic AI. My focus is on efficient training and clean, reproducible pipelines (CGPA 9.39/10). I love shipping experiences with elegant UX and clear documentation, and I actively build open-source projects and learning tools.",
  links: [
    { label: "GitHub", href: "https://github.com/Pragadees15" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pragadees15/" },
    { label: "Email", href: "mailto:pragadees1323@gmail.com" },
  ] as Link[],
};

export const researchInterests = [
  "Computer Vision",
  "Deep Learning",
  "Reinforcement Learning",
  "Agentic AI",
  "Efficient/Accelerated ML",
  "Applied Statistics",
  "NLP",
  "Generative Models",
];

export const education: EducationItem[] = [
  {
    degree: "M.Sc. Applied Data Science",
    institution: "Heriot-Watt University",
    location: "Edinburgh, United Kingdom",
    period: "2026 — 2027",
    meta: "1-Year Programme • Started Sep 2026 (Expected 2027)",
  },
  {
    degree: "B.Tech, Artificial Intelligence",
    institution: "SRMIST",
    location: "Chennai, India",
    period: "2022 — 2026",
    meta: "CGPA 9.39/10.0 | Graduated: May 2026",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "NPTEL: Programming in Java",
    issuer: "NPTEL",
    issued: "Oct 2023",
    expires: "No expiry",
    credentialId: "NPTEL23CS74S93356101",
    link: "/cert-nptel-java.pdf",
  },
  {
    title: "NPTEL: Database Management System",
    issuer: "NPTEL",
    issued: "Sep 2024",
    expires: "No expiry",
    credentialId: "NPTEL24CS75S133105294",
    link: "/cert-nptel-dbms.pdf",
  },
  {
    title: "NPTEL: Computer Architecture",
    issuer: "NPTEL",
    issued: "Oct 2023",
    expires: "No expiry",
    credentialId: "NPTEL23CS67S103356193",
    link: "/cert-nptel-computer-architecture.pdf",
  },
  {
    title: "Oracle Cloud Infrastructure 2024 Generative AI Certified Professional",
    issuer: "Oracle University",
    issued: "Jul 2024",
    expires: "Jul 2026",
    expired: true,
    credentialId: "100742430OCI2024GAIOCP",
    link: "/cert-oracle-cloud-computing.pdf",
  },
  {
    title: "Oracle Cloud Infrastructure 2024 Certified AI Foundations Associate",
    issuer: "Oracle University",
    issued: "Feb 2025",
    expires: "Feb 2027",
    credentialId: "100742430OCI24AICFA",
    link: "/cert-oracle-cloud-infrastructure.pdf",
  },
  {
    title: "AWS Academy: Machine Learning Foundations",
    issuer: "AWS Academy",
    issued: "Jun 2023",
    expires: "No expiry",
    credentialVia: "Credly",
    credentialId: "bdcti8sF",
    link: "/cert-aws-machine-learning.pdf",
  },
  {
    title: "AWS Academy: Data Engineering",
    issuer: "AWS Academy",
    issued: "Sep 2023",
    expires: "No expiry",
    credentialVia: "Credly",
    credentialId: "1rPYymwl",
    link: "/cert-aws-data-engineering.pdf",
  },
  {
    title: "AWS Academy: Cloud Foundations",
    issuer: "AWS Academy",
    issued: "Jun 2023",
    expires: "No expiry",
    credentialVia: "Credly",
    credentialId: "RzmF6iUO",
    link: "/cert-aws-cloud-foundations.pdf",
  },
  {
    title: "Hackathon: CINTEL Digithon",
    issuer: "SRMIST",
    issued: "Feb 2025",
    link: "/cert-cintel-digithon.pdf",
  },
  {
    title: "Hackathon: Hackstreet 3.0",
    issuer: "SRMIST",
    issued: "Mar 2025",
    link: "/cert-hackstreet-3.pdf",
  },
  {
    title: "Hackathon: Webathon 2.0",
    issuer: "SRMIST",
    issued: "Mar 2025",
    link: "/cert-webathon.pdf",
  },
];

export const skillsGrouped = {
  languages: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "Dart", "HTML", "CSS"],
  aiMl: [
    "TensorFlow",
    "PyTorch",
    "Keras",
    "Scikit-learn",
    "OpenCV",
    "RAPIDS cuDF/cuML",
    "NLTK",
    "Hugging Face",
  ],
  dataScience: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "SPSS", "Stats", "Hypothesis Testing"],
  web: ["React", "Next.js 16", "Tailwind CSS", "REST APIs", "Flask", "Node.js"],
  cloudDevops: ["AWS", "Oracle Cloud", "Vercel", "Git/GitHub", "CI/CD", "Serverless"],
  tools: ["Streamlit", "Jupyter", "VS Code", "Beautiful Soup", "PyTesseract", "Docker", "Pygame"],
};

export const projects: ProjectItem[] = [
  {
    title: "Acadion Mobile",
    stack: ["TypeScript", "React Native", "TanStack Query"],
    bullets: [
      "Offline-first React Native campus companion with local state caching, encrypted token storage, and 60fps Reanimated UI across 8+ academic modules.",
    ],
    repo: "https://github.com/Pragadees15/acadion-mobile",
    tags: ["Mobile", "TypeScript", "Offline-First"],
    featured: true,
  },
  {
    title: "EduSmartBot",
    stack: ["Python", "Flask", "OCR"],
    bullets: [
      "Flask AI study studio integrating PyTesseract + vision OCR, web scraping, and local Ollama inference across 5 interactive study modules.",
    ],
    repo: "https://github.com/Pragadees15/EduSmartBot",
    tags: ["AI/ML", "NLP", "Education"],
    featured: true,
  },
  {
    title: "Seat Finder",
    stack: ["TypeScript", "Next.js", "Parallel Scraping"],
    bullets: [
      "Next.js exam seat locator using parallel fan-out scraping to resolve SRMIST venue, room, and seat allocations in seconds with PNG/PDF export.",
    ],
    repo: "https://github.com/Pragadees15/seat-finder",
    demo: "https://seat-finder-react.vercel.app",
    tags: ["TypeScript", "Full-Stack", "Scraping"],
    featured: true,
  },
  {
    title: "Self-Driving Car",
    stack: ["Python", "PyTorch", "Reinforcement Learning"],
    bullets: [
      "PyTorch Deep Q-Learning autonomous driving simulation with 9 ray-cast sensors, GPU-accelerated training at 200+ episodes/min, and 60+ FPS Pygame telemetry.",
    ],
    repo: "https://github.com/Pragadees15/Self-driving-car",
    tags: ["Reinforcement Learning", "PyTorch", "Simulation"],
    featured: true,
  },
  {
    title: "GPU-Accelerated Fake News Detection System",
    stack: ["RAPIDS", "cuDF", "cuML", "Python"],
    bullets: [
      "Built text classification with GPU-accelerated preprocessing and training achieving 95%+ accuracy and 15x faster processing than CPU baselines.",
    ],
    repo: "https://github.com/Pragadees15/fake-news-detector",
    tags: ["AI/ML", "NLP", "GPU"],
    featured: false,
  },
];

export const FEATURED_PROJECT_COUNT = projects.filter((p) => p.featured).length;

// Newest first: the active role leads, then dated roles by end date, then undated programs.
export const experiences: ExperienceItem[] = [
  {
    title: "Technical Projects & Open Source",
    org: "Independent Work",
    location: "Remote",
    start: "Jan 2024",
    end: "Present",
    bullets: [
      "Built Acadion Mobile and portfolio with Next.js 16, Tailwind CSS, CI/CD, and automated testing workflows.",
      "Contributed to open-source repositories including Seat Finder, Acadion Mobile, and Raspberry Pi Security Camera.",
    ],
  },
  {
    title: "AI/ML Student Researcher",
    org: "Self-Directed Study and Coursework, SRMIST",
    location: "Chennai, India",
    start: "Jun 2023",
    end: "May 2026",
    bullets: [
      "Designed and executed ML experiments with reproducible pipelines and ablation studies.",
      "Conducted statistical analysis with Python and SPSS covering hypothesis tests, correlation, and regression.",
      "Completed baseline replications and literature reviews, presenting findings and mentoring peers.",
    ],
  },
  {
    title: "Embedded Firmware Engineer",
    org: "Linucare / Protechme · SRMIST (Part-time, Remote alongside B.Tech)",
    location: "Denmark (Remote)",
    start: "Feb 2025",
    end: "Feb 2026",
    bullets: [
      "Developed ESP32 firmware modules for communication logic, peripheral control, and device telemetry.",
      "Optimized power budgets through task scheduling, sleep-state strategies, and hardware-level tuning.",
      "Improved signal acquisition, data handling, and system responsiveness for low-power connected devices.",
      "Drove power profiling efforts and contributed to core firmware documentation and architecture decisions.",
    ],
  },
  {
    title: "Internships & Virtual Programs",
    org: "AICTE EduSkills, Google Android Developer, Altair",
    bullets: [
      "AWS AI-ML Virtual Internship covering SageMaker workflows, deployment, and MLOps.",
      "AWS Data Engineering track covering data pipelines, ETL workflows, and warehousing.",
      "Google Android Developer program covering Material Design and architecture components.",
      "Altair Data Science Master track covering analytics, visualization, and predictive modeling.",
    ],
  },
];

export const honors: HonorItem[] = [
  {
    title: "Top Decile CGPA — 9.39/10",
    issuer: "SRMIST",
    date: "2022 — 2026",
    description: "Ranked in the top decile with a 9.39 CGPA while completing AI core labs, electives, and research project work.",
    highlights: [
      { label: "CGPA", value: "9.39 / 10" },
      { label: "Focus", value: "AI labs & electives" },
    ],
    tags: ["Academic Excellence", "SRMIST"],
  },
  {
    title: "Multi-cloud & NPTEL Certification Streak",
    issuer: "Oracle • AWS Academy • NPTEL • SRMIST",
    date: "2023 — 2025",
    description: "Earned 11 credentials (8 certifications + 3 hackathons), 10 of them currently valid, spanning Oracle Cloud, AWS cloud/data/ML, NPTEL core CS courses, and SRMIST hackathons. The Oracle GenAI Professional certification expired in Jul 2026.",
    highlights: [
      { label: "Credentials", value: "11 total" },
      { label: "Breakdown", value: "8 certs · 3 hackathons" },
    ],
    tags: ["Certifications", "Continuous Learning"],
    link: "/cert-oracle-cloud-computing.pdf",
  },
  {
    title: "First Prize — Pentathon 2.0 & CINTEL Digithon",
    issuer: "CINTEL Digithon • Hackstreet 3.0 • Webathon 2.0",
    date: "2025",
    description: "Awarded first prize in Pentathon 2.0 (Hackstreet 3.0 & Webathon 2.0) and delivered a working prototype at CINTEL Digithon within 24-36 hour sprints.",
    highlights: [
      { label: "Events", value: "3 hackathons" },
      { label: "Outcome", value: "First Prize (2025)" },
    ],
    tags: ["Hackathons", "Awards"],
    link: "/cert-hackstreet-3.pdf",
  },
];

export const leadership: LeadershipItem[] = [
  {
    title: "Hackathon Pod Lead",
    role: "Product & Tech Lead",
    org: "CINTEL Digithon • Hackstreet 3.0 • Webathon 2.0",
    timeframe: "2025",
    location: "Chennai, India & Remote",
    description: "Formed cross-functional student pods and guided AI + UX MVPs from problem scoping to live judge demos under 24-36 hour timelines.",
    bullets: [
      "Scoped the architecture, split engineering tasks, and unblocked teammates during overnight sprints.",
      "Paired ML experimentation with responsive frontend prototypes for live technical judging.",
    ],
    impact: [
      { label: "Hackathons", value: "3 led" },
      { label: "Team size", value: "4-6 builders" },
    ],
    tags: ["Hackathons", "Product Sense", "Rapid Delivery"],
    link: "/cert-hackstreet-3.pdf",
  },
  {
    title: "Open-Source Maintainer & Docs Steward",
    role: "Docs & UX Steward",
    org: "GitHub Community",
    timeframe: "2022 — Present",
    location: "Remote",
    description: "Packaged personal builds (Acadion Mobile, EduSmartBot, Seat Finder, Self-Driving Car, Raspberry Pi Security Camera) with quick-start guides and architecture walkthroughs.",
    bullets: [
      "Maintained issue templates, release notes, and setup scripts to lower contributor onboarding friction.",
      "Added architecture maps, screenshots, and FAQs so developers can run builds locally in minutes.",
    ],
    impact: [
      { label: "Featured builds", value: "4 shipped" },
      { label: "Clones/Forks", value: "35+" },
    ],
    tags: ["Open Source", "Documentation", "Developer Experience"],
    link: "https://github.com/Pragadees15",
  },
  {
    title: "Peer AI/ML Mentor & Study Facilitator",
    role: "Peer Mentor",
    org: "SRMIST AI Cohort",
    timeframe: "2023 — 2025",
    location: "Chennai, India",
    description: "Mentored fellow undergraduates through ML fundamentals, PyTorch model debugging, and reproducible research workflows.",
    bullets: [
      "Organized peer code reviews and study sessions covering computer vision, deep learning, and data pipelines.",
      "Shared structured experiment templates and lab notes so juniors could replicate baseline models quickly.",
    ],
    impact: [
      { label: "Peers mentored", value: "40+ students" },
      { label: "Focus", value: "PyTorch & ML Labs" },
    ],
    tags: ["Mentorship", "Community", "Knowledge Sharing"],
  },
];


