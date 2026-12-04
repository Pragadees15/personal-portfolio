export const profile = {
  name: "Pragadeeswaran K",
  title: "AI/ML Engineer",
  location: "Edinburgh, UK & Tiruvannamalai, IN",
  email: "pragadees1323@gmail.com",
  phone: "+44 7344 733803",
  phoneSecondary: "+91 99436 92130",
  github: "https://github.com/Pragadees15",
  linkedin: "https://www.linkedin.com/in/pragadees15/",
  summary:
    "B.Tech AI (CGPA 9.39/10.0). Focused on computer vision, reinforcement learning, and efficient ML systems.",
};

export const skills = [
  "Python",
  "TypeScript",
  "TensorFlow",
  "PyTorch",
  "RAPIDS",
  "OpenCV",
  "React/Next.js",
  "Tailwind CSS",
  "AWS",
  "SPSS",
  "SQL",
];

export type Project = {
  title: string;
  tech: string[];
  href?: string;
  repo?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "GPU-Accelerated Fake News Detection",
    tech: ["RAPIDS", "cuDF", "cuML", "Python"],
    href: "#",
    repo: "https://github.com/Pragadees15",
    image: "/window.svg",
  },
  {
    title: "Autonomous Driving DQN",
    tech: ["PyTorch", "RL", "Pygame"],
    href: "#",
    repo: "https://github.com/Pragadees15",
    image: "/window.svg",
  },
  {
    title: "Acadion Mobile",
    tech: ["React Native", "TypeScript"],
    href: "#",
    repo: "https://github.com/Pragadees15",
    image: "/window.svg",
  },
];


