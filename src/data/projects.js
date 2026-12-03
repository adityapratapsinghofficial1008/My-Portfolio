import anveshanaImage from "../assets/projects/Screenshot 2026-12-03 193210.png";
import pagePulseImage from "../assets/projects/Screenshot 2026-12-03 193258.png";
import breakoutImage from "../assets/projects/Screenshot 2026-12-03 193723.png";
import noteIqImage from "../assets/projects/Screenshot 2026-12-03 193821.png";

export const projects = [
  {
    id: "billai",
    name: "BillAI",
    barLabel: "billai · finops gateway",
    meta: "Product & engineering · Sep 2026",
    subtitle: "FinOps AI API gateway & governance platform",
    description:
      "A multi-tenant gateway that puts OpenAI, Anthropic, Gemini and Groq behind one key. JWT auth, onboarding, scoped API keys and fail-open handling, with a provider-agnostic layer that tracks token usage, latency and spend by project, team and user — in real time.",
    technologies: ["Node.js", "Express", "PostgreSQL", "React", "JWT"],
    featuredHref: "https://github.com/adityapratapsinghofficial1008/BillAI",
    featuredLabel: "Open BillAI on GitHub",
    actions: [
      {
        label: "View on GitHub",
        href: "https://github.com/adityapratapsinghofficial1008/BillAI",
      },
    ],
  },
  {
    id: "breakout",
    name: "BREAKOUT",
    barLabel: "breakout · intellectual retention suite",
    meta: "AI product · Oct 2026",
    subtitle: "AI-powered learning platform",
    description:
      "Paste a YouTube tutorial; it comes back as a lesson. Transcripts are pulled, an LLM extracts key concepts, and the video auto-pauses at quiz checkpoints — answered by text or by voice with the Web Speech API. JWT auth with bcrypt hashing and email verification, deployed on Vercel and Render.",
    technologies: ["React 19", "Vite", "Tailwind", "Groq", "Mistral", "JWT"],
    image: breakoutImage,
    imageAlt: "BREAKOUT project screenshot",
    featuredHref: "https://github.com/adityapratapsinghofficial1008/BREAKOUT",
    featuredLabel: "Open BREAKOUT on GitHub",
    actions: [
      {
        label: "View on GitHub",
        href: "https://github.com/adityapratapsinghofficial1008/BREAKOUT",
      },
    ],
  },
  {
    id: "noteiq",
    name: "NoteIQ",
    barLabel: "noteiq · study archive & practice tests",
    meta: "AI product · Oct 2026",
    subtitle: "AI-powered learning platform",
    description:
      "Upload a chapter or a lecture PDF and get a quiz written from that content only — no outside knowledge, no invented answers. A small workflow, deliberately narrow: the model is grounded to the pages you gave it.",
    technologies: ["LLM APIs", "PDF parsing", "React", "Quiz generation"],
    image: noteIqImage,
    imageAlt: "NoteIQ project screenshot",
    featuredHref: "https://github.com/adityapratapsinghofficial1008/NoteIQ",
    featuredLabel: "Open NoteIQ on GitHub",
    actions: [
      {
        label: "View on GitHub",
        href: "https://github.com/adityapratapsinghofficial1008/NoteIQ",
      },
    ],
  },
  {
    id: "anveshana",
    name: "Anveshana",
    barLabel: "anveshana-umber.vercel.app",
    meta: "Web build · Nov 2026",
    subtitle: "A tech community, built from scratch",
    description:
      "A serious community for people curious about technology, innovation, entrepreneurship and philosophy. I built the entire web presence from an empty repository — structure, layout, copy, responsive behaviour — going from first sketch to live page in days, not weeks.",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel", "AI-assisted dev"],
    image: anveshanaImage,
    imageAlt: "Anveshana project screenshot",
    featuredHref: "https://anveshana-umber.vercel.app/",
    featuredLabel: "Visit Anveshana website",
    actions: [
      { label: "Visit the site", href: "https://anveshana-umber.vercel.app/" },
      {
        label: "View on GitHub",
        href: "https://github.com/adityapratapsinghofficial1008/Anveshana",
      },
    ],
  },
  {
    id: "page-pulse",
    name: "Page-Pulse",
    barLabel: "page-pulse-neon-nine.vercel.app",
    meta: "Web tool · SEO auditor",
    subtitle: "Instant on-page SEO snapshot tool",
    description:
      "A lightweight auditor that scores any URL across seven SEO metrics in a clean interface — checking titles, meta descriptions, headings, image accessibility, word count, and more in seconds.",
    technologies: ["SEO Audit", "Web", "Vercel", "JavaScript"],
    image: pagePulseImage,
    imageAlt: "Page-Pulse project screenshot",
    featuredHref: "https://page-pulse-neon-nine.vercel.app/",
    featuredLabel: "Visit Page-Pulse website",
    actions: [
      { label: "Visit the site", href: "https://page-pulse-neon-nine.vercel.app/" },
      {
        label: "Page-Pulse source",
        href: "https://github.com/adityapratap108/Page-Pulse",
      },
    ],
  },
];

export const additionalProject = {
  name: "Digital Footprint Searcher",
  description:
    "An OSINT dashboard that pulls a person's public trail from GitHub, Reddit and Instagram into one view.",
  href: "https://github.com/adityapratap108/Digital-Footprint-Searcher",
};
