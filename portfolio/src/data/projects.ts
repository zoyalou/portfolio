export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: "design" | "frontend";
  role: string;
  timeline: string;
  tools: string[];
};

export const projects: Project[] = [
  {
    slug: "build-change",
    title: "Build Change: Image Classification Dashboard",
    summary: "A dashboard for tracking building images as a machine learning model classifies them.",
    category: "design",
    role: "Product Designer",
    timeline: "TBD",
    tools: ["Figma"],
  },
  {
    slug: "patchy",
    title: "Patchy: Gamified Sour Patch Kids Concept",
    summary: "A concept app that turns each snack pack into a collectible character. 1st place hackathon winner.",
    category: "design",
    role: "UI/UX Designer",
    timeline: "TBD",
    tools: ["Figma"],
  },
  {
    slug: "cs-sail",
    title: "Illinois CS Sail: Event Website and Brand Graphics",
    summary: "Design for UIUC's largest computer science outreach event for high school students.",
    category: "design",
    role: "Designer and Design Lead",
    timeline: "TBD",
    tools: ["Figma"],
  },
  {
    slug: "clothing-similarity-app",
    title: "Clothing Similarity App",
    summary: "A mobile app that suggests clothing using image similarity.",
    category: "frontend",
    role: "Developer",
    timeline: "Fall 2025",
    tools: ["Flutter", "FastAPI", "CLIP"],
  },
  {
    slug: "real-estate-app",
    title: "Real Estate Listings Web App",
    summary: "A web app for browsing and filtering property listings.",
    category: "frontend",
    role: "Software Development Intern",
    timeline: "TBD",
    tools: ["React", "Node", "MySQL"],
  },
];