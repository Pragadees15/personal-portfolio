import { honors, profile } from "@/data/resume";

const PERSON_ID_FRAGMENT = "#person";

const KNOWS_ABOUT = [
  "Artificial Intelligence",
  "Machine Learning",
  "Computer Vision",
  "Deep Learning",
  "Reinforcement Learning",
  "Agentic AI",
  "Generative Models",
  "Natural Language Processing",
  "Python",
  "PyTorch",
  "TensorFlow",
  "OpenCV",
  "RAPIDS",
  "Data Science",
  "Neural Networks",
  "MLOps",
  "Edge ML",
];

export function getPersonSchema(siteUrl: string, avatarUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}${PERSON_ID_FRAGMENT}`,
    name: profile.name,
    givenName: profile.name.split(" ")[0],
    familyName: profile.name.split(" ").slice(1).join(" "),
    jobTitle: profile.role,
    description:
      "Pragadeeswaran K is an AI/ML engineer building human-centered AI — focused on computer vision, deep learning, reinforcement learning and efficient ML systems.",
    url: siteUrl,
    mainEntityOfPage: { "@id": `${siteUrl}#profile-page` },
    email: profile.email,
    telephone: profile.phone,
    image: avatarUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tiruvannamalai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Heriot-Watt University",
        sameAs: "https://www.hw.ac.uk/",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Edinburgh",
          addressCountry: "GB",
        },
      },
      {
        "@type": "EducationalOrganization",
        name: "SRMIST",
        alternateName: "SRM Institute of Science and Technology",
        sameAs: "https://www.srmist.edu.in/",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chennai",
          addressCountry: "IN",
        },
      },
    ],
    sameAs: [profile.github, profile.linkedin, `mailto:${profile.email}`],
    knowsAbout: KNOWS_ABOUT,
    knowsLanguage: [
      { "@type": "Language", name: "English" },
      { "@type": "Language", name: "Tamil" },
    ],
    // Occupation node makes the "AI/ML Engineer" role machine-readable and
    // links the skill set, which helps entity/knowledge-panel matching.
    hasOccupation: {
      "@type": "Occupation",
      name: "AI/ML Engineer",
      occupationalCategory: "15-2051.00 Data Scientists",
      skills: KNOWS_ABOUT.join(", "),
    },
    // Surface honors/awards as first-class signals.
    award: honors.map((h) => h.title),
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "M.Sc. Applied Data Science",
        recognizedBy: {
          "@type": "Organization",
          name: "Heriot-Watt University",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "B.Tech Artificial Intelligence",
        recognizedBy: {
          "@type": "Organization",
          name: "SRMIST",
        },
      },
    ],
    nationality: { "@type": "Country", name: "India" },
  };
}

export function getWebsiteSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}#website`,
    name: "Pragadeeswaran K Portfolio",
    alternateName: ["Pragadeeswaran Portfolio", "Pragadees Portfolio"],
    url: siteUrl,
    description:
      "Portfolio of Pragadeeswaran K — AI/ML engineer building human-centered AI: projects, research, certifications, and writing.",
    author: {
      "@type": "Person",
      "@id": `${siteUrl}${PERSON_ID_FRAGMENT}`,
      name: profile.name,
    },
    publisher: {
      "@type": "Person",
      "@id": `${siteUrl}${PERSON_ID_FRAGMENT}`,
      name: profile.name,
    },
    inLanguage: "en-US",
    copyrightYear: new Date().getFullYear(),
    copyrightHolder: { "@type": "Person", name: profile.name },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/projects?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getProfilePageSchema(siteUrl: string, avatarUrl: string) {
  const now = new Date().toISOString();
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}#profile-page`,
    url: siteUrl,
    name: `${profile.name} — ${profile.role}`,
    headline: `${profile.name} — ${profile.role} building human-centered AI`,
    description:
      "Editorial portfolio of Pragadeeswaran K — selected AI/ML projects, research, certifications and ways to get in touch.",
    inLanguage: "en-US",
    dateModified: now,
    datePublished: "2024-01-01T00:00:00.000Z",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteUrl}/opengraph-image`,
      width: 1200,
      height: 630,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${siteUrl}${PERSON_ID_FRAGMENT}`,
      name: profile.name,
      image: avatarUrl,
      url: siteUrl,
    },
    isPartOf: { "@id": `${siteUrl}#website` },
  };
}

export function getBreadcrumbSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Selected Work",
        item: `${siteUrl}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Résumé",
        item: `${siteUrl}/resume`,
      },
    ],
  };
}

export function getFaqSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}#faq`,
    mainEntity: [
      {
        "@type": "Question",
        name: "Who is Pragadeeswaran K?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pragadeeswaran K is an AI/ML Engineer based between Tamil Nadu, India and Edinburgh, UK. He specializes in Computer Vision, Deep Reinforcement Learning, Agentic AI, and efficient machine learning systems.",
        },
      },
      {
        "@type": "Question",
        name: "What is Pragadeeswaran K's educational background and CGPA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pragadeeswaran K is pursuing an M.Sc. in Applied Data Science at Heriot-Watt University in Edinburgh, UK, and holds a B.Tech in Artificial Intelligence from SRMIST with a 9.39/10 CGPA (Top Decile).",
        },
      },
      {
        "@type": "Question",
        name: "What AI and software projects has Pragadeeswaran K built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "His featured projects include Acadion Mobile (React Native academic portal with offline state engine), EduSmartBot (OCR + Ollama LLM adaptive quiz generator), Seat Finder (parallel exam venue parser), Self-Driving Car (PyTorch DQN with 9 ray-cast sensors), and a GPU-Accelerated Fake News Detection System using NVIDIA RAPIDS cuDF and cuML.",
        },
      },
      {
        "@type": "Question",
        name: "What technologies and frameworks does Pragadeeswaran K use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "His core stack includes Python, TypeScript, PyTorch, TensorFlow, Keras, OpenCV, Scikit-learn, NVIDIA RAPIDS, Hugging Face, Next.js, React, Flask, Docker, AWS, and Oracle Cloud.",
        },
      },
      {
        "@type": "Question",
        name: "How can I contact or hire Pragadeeswaran K?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `You can reach Pragadeeswaran K via email at ${profile.email}, connect on LinkedIn (${profile.linkedin}), or view his open-source work on GitHub (${profile.github}). He is available for AI/ML engineering and data science roles.`,
        },
      },
    ],
  };
}

