import { PROFILE } from "@/lib/profile";

export interface HeroNavLink {
  name: string;
  href: string;
}

export const HERO_NAV_LINKS: HeroNavLink[] = [
  { name: "Home", href: "#hero" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
];

export const HERO_COPY = {
  eyebrow: "SOFTWARE ENGINEERING • COMSATS '27",
  greeting: "Hi, I'm Zohaib Umer.",
  headlineLines: [
    "I build full-stack",
    "products that put",
    "AI to work.",
  ] as const,
  bio: "I'm a final-year Software Engineering student at COMSATS Wah. I build with React, Node.js and Python, from database architecture to deployment.",
  primaryCta: {
    label: "View my projects",
    href: "#projects",
  },
  secondaryCta: {
    label: "Download résumé",
    href: "/resume/Zohaib_Umer_CV.pdf",
    download: "Zohaib_Umer_CV.pdf",
  },
  availability: "Available for work",
  initials: "ZU",
} as const;

export const HERO_SOCIAL_LINKS = [
  {
    id: "github",
    name: "GitHub",
    href: PROFILE.github,
    isExternal: true,
    showArrow: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: PROFILE.linkedin,
    isExternal: true,
    showArrow: true,
  },
  {
    id: "email",
    name: "Email",
    href: `mailto:${PROFILE.email}`,
    isExternal: false,
    showArrow: false,
  },
] as const;

export const HERO_TERMINAL = {
  windowTitle: "zohaib ~/profile",
  building: {
    command: "what_im_building",
    featured: {
      title: "CareerPilot AI",
      description: "AI career mentor and mock-interview coach",
      demoLabel: "Live demo",
      demoUrl: "https://career-pilot-ai-lemon-eight.vercel.app/",
      codeLabel: "View code",
      codeUrl: "https://github.com/imzohaib-web/CareerPilot-AI",
    },
    secondary: {
      title: "FBISE Adaptive Learning Path",
      description: "Curriculum-grounded AI learning with RAG.",
      status: "Final year project • in progress",
    },
  },
  experience: {
    command: "experience",
    stats: [
      { value: "2", label: "years of building" },
      { value: "15+", label: "projects" },
      { value: "10+", label: "credentials" },
    ],
    role: "MERN stack developer intern at EziTech",
  },
  recognition: {
    command: "recognition",
    highlight: "Finalist",
    text: ", Alibaba Cloud AI Hackathon Pakistan 2026",
  },
} as const;

export const HERO_TECH_STRIP = [
  { id: "react", name: "React" },
  { id: "javascript", name: "JavaScript" },
  { id: "nodejs", name: "Node.js" },
  { id: "python", name: "Python" },
  { id: "fastapi", name: "FastAPI" },
  { id: "mongodb", name: "MongoDB" },
  { id: "llm-apis", name: "LLM APIs" },
] as const;
