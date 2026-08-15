// ─────────────────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update the site —
// nothing below is hard-coded into components.
// Links marked "#" are placeholders (not provided in the source resume) —
// swap in the real repo / demo URL when ready.
// ─────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Muhammad Awais",
  role: "Software Engineer — Full-Stack & Mobile App Developer",
  location: "Lahore, Pakistan",
  email: "usernameawais310@gmail.com",
  phone: "+92-316-4235400",
  github: "https://github.com/AwaisAli310",
  linkedin: "https://www.linkedin.com/in/malik-awais-892684347/",
  fiverr: "#",
  whatsapp: "https://wa.me/923164235400",
  resumeUrl: "/Muhammad_Awais_Resume.pdf",
  image: "awais",
  summary:
    "Software Engineering graduate with hands-on experience building full-stack web and mobile applications using React.js, Next.js, React Native, Flutter, and Node.js/NestJS. Recently completed a paid internship on a multi-branch pharmacy management system, working on React Native mobile screens, REST API integration, and role-based authentication (RBAC). Comfortable working across the stack — from responsive UIs to backend APIs and databases — and picks up new tools quickly, including AI-assisted development workflows to speed up coding, debugging, and learning. Looking for a junior developer role or paid internship to keep growing and contribute to real products.",
};

export const stats = [
  { value: "4", label: "Internships & Roles", sub: "Real-world experience", icon: "briefcase" },
  { value: "3", label: "Shipped Projects", sub: "Delivered successfully", icon: "rocket" },
  { value: "4", label: "Platforms & Tools", sub: "Web, Mobile, API, DB", icon: "layers" },
  { value: "2026", label: "Graduating", sub: "Software Engineer", icon: "cap" },
] as const;

export const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "Dart", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Flutter",
      "Tailwind CSS",
      "React Hooks",
      "Context API",
      "Responsive Design",
    ],
  },
  {
    label: "Mobile",
    items: ["React Native", "Flutter", "Cross-Platform Dev", "Mobile UI Development"],
  },
  {
    label: "Backend",
    items: ["Node.js", "NestJS", "Django", "Flask", "FastAPI", "RESTful APIs"],
  },
  {
    label: "Databases",
    items: ["MySQL", "PostgreSQL (NeonDB)", "Firebase / Firestore"],
  },
  {
    label: "Auth & Cloud",
    items: ["JWT Authentication", "RBAC", "Firebase Auth", "Firebase", "Cloudinary"],
  },
  {
    label: "Tooling & Practice",
    items: ["Git", "GitHub", "GitLab", "Postman", "Agile", "Scrum"],
  },
  {
    label: "AI-Assisted Development",
    items: ["GitHub Copilot", "Claude", "ChatGPT", "Gemini"],
  },
];

/** Feature cards shown under the Experience page hero */
export const experienceFeatures = [
  {
    icon: "code",
    title: "Real Projects",
    subtitle: "Shipped features used by real users",
  },
  {
    icon: "users",
    title: "Team Collaboration",
    subtitle: "Worked with cross-functional teams",
  },
  {
    icon: "rocket",
    title: "Problem Solving",
    subtitle: "Solved real problems at scale",
  },
  {
    icon: "trending",
    title: "Continuous Growth",
    subtitle: "Always learning, always building",
  },
] as const;

export const experience = [
  {
    role: "Backend Mobile Intern",
    org: "AppAura",
    period: "Dec 2025 – Mar 2026",
    icon: "briefcase",
    latest: true,
    tech: ["React Native", "REST APIs", "RBAC", "Git", "Agile / Scrum"],
    points: [
      "Developed React Native screens for a multi-branch pharmacy management system, covering sales, inventory, and reporting workflows",
      "Integrated the mobile app with backend REST APIs, handling real-time sales, inventory, and reporting data",
      "Implemented authentication and Role-Based Access Control (RBAC) so admins, managers, and staff each see access appropriate to their role",
      "Collaborated with senior developers to debug cross-platform issues and refactor existing components for better reliability",
      "Used Git for version control and took part in daily standups and sprint planning within an Agile/Scrum team",
    ],
  },
  {
    role: "Web Development Intern",
    org: "Delta Labs",
    period: "Jun 2025 – Jul 2025",
    icon: "monitor",
    tech: ["React.js", "Next.js", "JavaScript", "Responsive UI", "Git"],
    points: [
      "Built and maintained responsive web pages using React.js and Next.js",
      "Fixed UI bugs and restructured components to improve performance and maintainability",
      "Implemented new features based on feedback from senior developers",
      "Tested pages across multiple screen sizes to ensure consistent layout and behavior",
    ],
  },
  {
    role: "Website & Social Media Manager",
    org: "MAO College",
    period: "May 2025 – Jul 2025",
    icon: "megaphone",
    tech: ["Content Management", "Social Media", "Communication", "Planning"],
    points: [
      "Maintained and updated content on the official college website",
      "Planned and published social media content to keep the college's online presence active",
    ],
  },
];

/** "The Impact" band at the bottom of the Experience page */
export const impactStats = [
  { value: "3+", label: "Roles & Internships", icon: "briefcase" },
  { value: "3+", label: "Projects Shipped", icon: "rocket" },
  { value: "10+", label: "Technologies Used", icon: "code" },
  { value: "100%", label: "Learning & Growing", icon: "users" },
] as const;

export const education = {
  degree: "Bachelor of Software Engineering",
  school: "Superior University, Lahore",
  period: "2022 – 2026",
  detail: "CGPA: 3.45 / 4.00",
  prior: "Pre-Engineering — MAO College, Lahore (2020 – 2022)",
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** Short one-line subtitle shown under the project name on the detail page */
  subtitle?: string;
  description: string;
  features: string[];
  tech: string[];
  category: "Web" | "Mobile" | "Full-Stack";
  github: string;
  demo: string | null;
  /** Custom label for the demo button, e.g. "Live on Play Store" (defaults to "Live Demo") */
  demoLabel?: string;
  featured?: boolean;
  status?: string;
  images?: string[];
  /** Square brand-mark image shown in the project card & detail header */
  logo?: string;
  /** Wide banner image for the card top / detail hero. Falls back to images[0]. */
  banner?: string;
  /** True when the banner image already has a platform badge baked into the artwork */
  bannerHasBadge?: boolean;
  role?: string;
  duration?: string;
  challenges?: string[];
  solutions?: string[];
  /** Platform badges shown in the sidebar, e.g. ["Android"], ["Web"] */
  platforms?: string[];
  /** Feature highlights rendered in the dark green banner at the bottom of the detail page */
  highlights?: { icon: string; title: string; description: string }[];
};

export const projects: Project[] = [
  {
    slug: "reciteright",
    name: "ReciteRight",
    tagline: "Quran Recitation & Tajweed Correction App — Final Year Project",
    subtitle: "AI-Powered Quran Learning & Memorization",
    description:
      "A Flutter mobile app that records Quran recitation and analyzes it against Tajweed rules to flag mistakes, backed by a Flask service that runs OpenAI Whisper speech recognition with custom alignment logic.",
    features: [
      "Records recitation and checks it against Tajweed rules to flag mistakes",
      "Feedback screen highlights specific mistakes as users know exactly what to correct",
      "Flask backend running OpenAI Whisper, with custom logic to align spoken words against reference ayahs",
      "Gamification – XP, levels, and streak tracking to encourage daily practice",
    ],
    tech: ["Flutter", "Flask", "OpenAI Whisper", "Speech Recognition", "Dart", "Python"],
    category: "Mobile",
    github: "#",
    demo: "#",
    demoLabel: "Live on Play Store",
    featured: true,
    logo: "reciteright-logo",
    banner: "reciteright-banner",
    bannerHasBadge: true,
    status: "In final testing ahead of Play Store release",
    platforms: ["Android"],
    highlights: [
      {
        icon: "download",
        title: "AI-Powered Tajweed Analysis",
        description: "Smart feedback using OpenAI Whisper",
      },
      {
        icon: "target",
        title: "Word-by-Word Matching",
        description: "Custom alignment logic for higher accuracy",
      },
      {
        icon: "gamepad",
        title: "Gamified Learning",
        description: "XP, levels & streaks for consistent practice",
      },
      {
        icon: "rocket",
        title: "Built with Clean Architecture",
        description: "Scalable backend with Flask & Python",
      },
    ],
    images: [
      "r1",
      "r2",
      "r3",
      "r4",
    ],
    role: "Solo developer — mobile app, backend service, and ML integration",
    duration: "Final Year Project — 6 months",
    challenges: [
      "Comparing spoken Tajweed recitation against reference ayahs with enough precision to give useful feedback",
      "Running speech recognition fast enough to feel responsive inside a mobile app",
      "Keeping users motivated to practice daily rather than dropping off after a few sessions",
    ],
    solutions: [
      "Built a Flask service around OpenAI Whisper with custom alignment logic to score recitation word-by-word against reference ayahs",
      "Split heavy processing to the backend so the Flutter client stays responsive while feedback is generated",
      "Added XP, levels, and streak tracking to turn daily practice into a habit loop",
    ],
  },
  {
    slug: "appaura-analytics",
    name: "AppAura Analytics",
    tagline: "Pharmacy Management System — Internship Project",
    description:
      "A centralized dashboard for managing sales, inventory, branches, reporting, and user roles across a multi-branch pharmacy.",
    features: [
      "Role-based access so admins, managers, and staff only see features relevant to their role",
      "UI composed for analytics charts, displays key metrics, and stock levels",
    ],
    tech: ["React Native", "REST APIs", "RBAC"],
    category: "Mobile",
    github: "#",
    demo: null,
  },
  {
    slug: "mw-sports-web",
    name: "MW Sports — Web",
    tagline: "Full-Stack E-Commerce Store",
    subtitle: "A Complete Storefront & Admin Dashboard",
    description:
      "A full-stack e-commerce store with product listings, cart, and a full checkout flow, using JWT-based authentication for login and signup.",
    features: [
      "JWT-based authentication for login and signup",
      "Cloudinary integration for storing and serving product images",
      "Next.js frontend with a NestJS backend",
      "NeonDB (PostgreSQL) for reliable data storage",
    ],
    tech: ["Next.js", "NestJS", "PostgreSQL", "NeonDB", "JWT", "Cloudinary"],
    category: "Full-Stack",
    github: "#",
    demo: "#",
    logo: "mw-sports-logo",
    banner: "mw-sports-banner",
    images: [
      "m1",
      "m2",
      "m3",
      "m4",
    ],
    role: "Full-stack developer — storefront, admin panel, and API",
    duration: "3 months",
    platforms: ["Web"],
    highlights: [
      {
        icon: "layers",
        title: "Full Storefront & Admin",
        description: "One codebase for shoppers and store owners",
      },
      {
        icon: "shield",
        title: "JWT-Based Auth",
        description: "Secure login, signup & role-gated routes",
      },
      {
        icon: "cloud",
        title: "Cloudinary Media",
        description: "Fast, consistent product image delivery",
      },
      {
        icon: "database",
        title: "Built on NeonDB",
        description: "Reliable PostgreSQL data storage",
      },
    ],
    challenges: [
      "Building an admin panel that lets non-technical store owners manage products, stock, and pricing without touching code",
      "Keeping product images fast to load and consistently sized across a growing catalog",
      "Securing signup/login and gating admin routes from public shoppers",
    ],
    solutions: [
      "Built a dedicated admin dashboard (products, orders, inventory, promotions) on top of the same NestJS API as the storefront",
      "Used Cloudinary for image upload, storage, and delivery instead of hand-rolling file handling",
      "Implemented JWT-based auth with role checks so admin routes are separated from customer-facing ones",
    ],
  },
  {
    slug: "mw-sports-mobile",
    name: "MW Sports — Mobile",
    tagline: "Cross-Platform Storefront App",
    description:
      "The mobile counterpart of the MW Sports store, connected to Firebase for authentication and data storage.",
    features: [
      "Product browsing, cart functionality, and a basic payment flow",
      "Firebase Authentication and real-time data sync for a seamless, secure shopping experience",
    ],
    tech: ["Flutter", "Firebase", "Firestore"],
    category: "Mobile",
    github: "#",
    demo: null,
    logo: "mw-sports-logo",
    banner: "mw-sports-mobile-banner",
    images: [
      "mb1",
      "mb2",
      "mb3",
      "mb4",
      "mb5",
    ],
  },
  {
    slug: "blogpro",
    name: "BlogPro",
    tagline: "Blogging Platform",
    description:
      "A Django blogging application with authentication and full post creation, editing, and deletion.",
    features: [
      "Login / signup and full CRUD for posts",
      "Rich admin panel for managing posts",
      "Category-based filtering",
    ],
    tech: ["Django", "Python", "SQL"],
    category: "Web",
    github: "#",
    demo: null,
    banner: "blog-pro-banner",
    images: [
      "b1",
      "b2",
      "b3",
      "b4",
      "b5",
    ],
  },
  {
    slug: "shop-smart",
    name: "Shop Smart",
    tagline: "E-Commerce Shopping Platform",
    description:
      "A Django-based e-commerce web application for browsing products, managing a cart, and completing checkout.",
    features: [
      "Product listings with category browsing",
      "Shopping cart & checkout flow",
      "Django admin panel for managing products & orders",
    ],
    tech: ["Django", "Python", "SQL"],
    category: "Web",
    github: "https://github.com/AwaisAli310/Django-ShopSmart",
    demo: null,
    images: [
      "sm1",
      "sm2",
      "sm3",
      "sm4",
      "sm5",
    ],
  },
];

/** Small trust-signal row shown under the Services page hero */
export const serviceHighlights = [
  {
    icon: "zap",
    title: "High Quality",
    subtitle: "Clean, scalable & maintainable code",
  },
  {
    icon: "clock",
    title: "On-Time Delivery",
    subtitle: "I respect deadlines & deliver on time",
  },
  {
    icon: "chat",
    title: "Clear Communication",
    subtitle: "Regular updates & transparent process",
  },
] as const;

export const services = [
  {
    icon: "code",
    title: "Full-Stack Web Apps",
    description:
      "End-to-end web applications with React or Next.js on the frontend and Node.js, NestJS, or Python (FastAPI) on the backend — from idea to deployed product.",
    tech: ["Next.js", "React", "Node.js", "NestJS", "PostgreSQL", "MongoDB"],
    badge: "MOST REQUESTED",
  },
  {
    icon: "smartphone",
    title: "Cross-Platform Mobile Apps",
    description:
      "Modern, cross-platform mobile applications using Flutter or React Native for iOS and Android, with clean UI and smooth performance.",
    tech: ["Flutter", "React Native", "Firebase", "REST APIs", "SQLite"],
  },
  {
    icon: "plug",
    title: "API Integration & Backend Work",
    description:
      "REST API design and development, third-party API integration, JWT authentication, role-based access control (RBAC), and database design with SQL (PostgreSQL, MySQL, MongoDB, Firebase).",
    tech: ["Node.js", "NestJS", "PostgreSQL", "MongoDB", "Firebase", "JWT"],
  },
  {
    icon: "edit",
    title: "UI Fixes & Feature Builds",
    description:
      "Bug fixes, responsive layout repairs, performance optimization, and building new features for existing React, Next.js, Flutter, or Node.js applications.",
    tech: ["React / Next.js", "Tailwind CSS", "Flutter", "Performance"],
  },
];

export const testimonials = [
  {
    quote:
      "Awais quickly became a dependable member of the team. He picked up our React Native architecture fast, integrated REST APIs cleanly, and consistently shipped production-ready features with well-structured, maintainable code. He took real ownership of the modules assigned to him, worked well with our backend team, and was quick to solve issues on his own instead of waiting to be told what to do. Reliable, coachable, and someone I'd happily bring onto another team.",
    author: "Atif Mehar",
    role: "React Native Team Lead",
    company: "AppAura",
    relationship: "Worked together at AppAura",
    badge: "Verified Employer",
    initials: "AM",
  },
  {
    quote:
      "Working with Awais was one of the best freelance experiences we've had. He built out both our web and mobile apps, kept communication constant throughout, and always understood exactly what we were asking for — even when our own requirements were still taking shape. Revisions came back fast, the UI quality was excellent, and the backend integration held up well after launch. He's easy to work with and easy to trust with a real project.",
    author: "Waleed Ahmad",
    role: "Founder",
    company: "MW Sports",
    relationship: "MW Sports — Web & Mobile App",
    badge: "Verified Client",
    initials: "WA",
  },
  {
    quote:
      "Awais consistently delivered creative work that aligned perfectly with our brand identity. His attention to detail and turnaround time stood out immediately, and he never hesitated to iterate when we asked for changes. Communication was always clear and professional, which made collaborating on multiple rounds of feedback genuinely easy. He clearly takes pride in getting the final result right.",
    author: "Mohsin Farhat",
    role: "Creative Director",
    company: "Reel & Royal",
    relationship: "Graphic design collaboration",
    badge: "Verified Collaboration",
    initials: "MF",
  },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];
