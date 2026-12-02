export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: "design" | "frontend";
  role: string;
  timeline: string;
  tools: string[];
  details: {
    problem: string;
    process: string[];
    solution: string[];
    outcome: string;
  };
};

export const projects: Project[] = [
  {
    slug: "build-change",
    title: "Build Change: Image Classification Dashboard",
    summary: "A dashboard for visualizing building photos as they move through an image-classification pipeline, with views for image status, validation runs, postprocessing scripts, and categorization.",
    category: "design",
    role: "Product Designer (one of two)",
    timeline: "TBD",
    tools: ["Figma"],
    details: {
      problem: "Build Change's tool helps people in rural areas identify construction problems by uploading photos of their buildings. The team needed a clear way to see how those photos moved through the image-classification pipeline.",
      process: [
        "Presented designs during weekly client calls to check alignment with client specifications and revise as needed.",
        "Worked with developers to implement the designs and adjusted them based on developer feedback.",
      ],
      solution: [
        "Designed clear image states for in queue, processing, and done.",
        "Designed dashboard views for validation runs, postprocessing scripts, and image categorization.",
      ],
      outcome: "Designed the dashboard experience. The supplied project details do not specify whether it launched or what feedback the client shared.",
    },
  },
  {
    slug: "sour-play",
    title: "SourPlay: A Gamified AR Concept for Sour Patch Kids",
    summary: "A first-place hackathon concept that extends snacking into a collectible AR experience, where scannable cards unlock Patchy characters to discover and explore.",
    category: "design",
    role: "UI/UX Designer",
    timeline: "Less than 24 hours",
    tools: ["Figma"],
    details: {
      problem: "In a 24-hour hackathon, our team explored how a Mondelēz snack brand could connect with consumers beyond the moment of eating. We focused on Sour Patch Kids and the opportunity to extend brand engagement through collectibles and emerging technology.",
      process: [
        "Researched food trends and the growing popularity of AR and gaming.",
        "Identified blind-box collectibles and Gen Z and millennial interest in interactive experiences as inspiration for ongoing engagement.",
        "Designed an interactive UI/UX prototype in Figma and shaped the concept around research, feasibility, and scalability.",
      ],
      solution: [
        "Created SourPlay, an experience where a scannable card in each pack unlocks a unique Patchy character.",
        "Let users reveal a character from a virtual blind pack, explore a virtual world, and view characters in their surroundings with AR.",
        "Proposed limited-edition and seasonal packs to keep collecting fresh.",
      ],
      outcome: "Selected as a Top 5 team to present to the judges and placed first overall. The student hackathon concept was sponsored by Mondelēz International and the National Center for Supercomputing Applications, and organized by Design For America at UIUC. This concept is not affiliated with or endorsed by Mondelēz.",
    },
  },
  {
    slug: "where2meet",
    title: "Where2Meet: Group Meetup Planning",
    summary: "A website and app concept that helps friends choose a convenient meetup spot based on everyone's locations and preferences.",
    category: "design",
    role: "TBD",
    timeline: "TBD",
    tools: [],
    details: {
      problem: "Choosing a meetup spot for a group means coordinating everyone's locations, finding a fair option, and agreeing on a place.",
      process: [
        "Worked with a four-person team to shape the coordination problem into a simple user flow.",
        "Balanced location information, destination recommendations, and group preferences.",
      ],
      solution: [
        "Users enter their locations and see restaurants, cafes, and other destinations near a calculated central point.",
        "Group members vote on where to meet.",
      ],
      outcome: "The supplied project details do not specify whether the work was a concept, prototype, or launched product, or what was learned from testing.",
    },
  },
  {
    slug: "cs-sail",
    title: "Illinois CS Sail 2026 Website",
    summary: "A responsive event website for CS Sail, a student-run University of Illinois computer science event, designed to make event details and resources easy to find.",
    category: "design",
    role: "Designer and Design Lead",
    timeline: "2026",
    tools: ["Figma"],
    details: {
      problem: "CS Sail introduces participants to computer science at the University of Illinois through workshops, activities, and other programming. Attendees need an easy way to learn about the event and find useful information and resources.",
      process: [
        "Developed a cohesive visual direction and organized information for readability and accessibility.",
        "Focused on responsive layouts and information hierarchy so attendees can find key details quickly.",
        "As a designer, created the login, FAQ, and about-the-team pages, as well as social media graphics and merchandise.",
        "As design lead, led four designers, tracked weekly deliverables, and helped the team build a shared understanding of design fundamentals.",
      ],
      solution: [
        "Designed a responsive event website with a consistent visual identity and a clear structure for event details and resources.",
      ],
      outcome: "The supplied project details do not specify the site's launch date, attendance or visitor numbers, or feedback. The specific pages delivered for the 2026 site are not identified in the notes.",
    },
  },
  {
    slug: "clothing-similarity-app",
    title: "Clothing Similarity App",
    summary: "A Flutter app that uses CLIP image embeddings and cosine similarity to find clothing similar to a selected item.",
    category: "frontend",
    role: "Developer",
    timeline: "Fall 2025",
    tools: ["Flutter", "FastAPI", "CLIP", "SQL"],
    details: {
      problem: "Finding clothing similar to a piece you already like can take time. This app uses image similarity to help people discover related clothing items.",
      process: [
        "Started with an HTML interface and converted the experience into a Flutter mobile app.",
        "Built a FastAPI backend and used separate SQL tables for tops and bottoms.",
        "Used CLIP image embeddings and cosine similarity to compare clothing items.",
      ],
      solution: [
        "Added a Generate Based on Picked Clothing flow: users choose a clothing item and use a modal to find similar items.",
      ],
      outcome: "The supplied details describe the app architecture and similarity flow, but do not specify testing results or what you would improve next.",
    },
  },
  {
    slug: "real-estate-app",
    title: "Real Estate Listings Web App",
    summary: "A full-stack property listings app with filters, pagination, property detail pages, maps, and a resilient image gallery.",
    category: "frontend",
    role: "Software Development Intern, IDX Exchange",
    timeline: "12-week program (dates TBD)",
    tools: ["React", "Node.js", "Express", "MySQL", "Docker", "Google Maps Embed"],
    details: {
      problem: "Property seekers need ways to narrow listings and review relevant details, including where a property is located. This project explored a searchable listing experience as part of a structured development program.",
      process: [
        "Built a Node.js and Express backend backed by a Dockerized MySQL database.",
        "Built a React frontend with listing filters, pagination, and property detail pages.",
        "Integrated Google Maps Embed to show property locations.",
        "Worked through a guided curriculum with weekly milestones during the 12-week program.",
      ],
      solution: [
        "Created a property listings experience with filters, pagination, detail pages, and maps.",
        "Built a PropertyImageGallery component that checks MLS photo URLs before rendering them, addressing the risk of expired URLs producing broken images.",
      ],
      outcome: "The supplied details describe the core app features and image-gallery approach. They do not specify which additional features were completed, mentor feedback, or program results.",
    },
  },
];