/* Everything on the Stack page. The sidebar counts these, so the number updates by itself. */

type StackGroup = { title: string; items: string[]; used: string };

export const STACK: StackGroup[] = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "PHP", "Python", "Java", "SQL", "HTML", "CSS"],
    used: "TypeScript and SQL run LoL Rank Tracker, PHP and SQL run the Velour shop, and JavaScript runs the Wings 2 Go cart.",
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Vue.js", "Angular", "Inertia.js", "Tailwind CSS"],
    used: "React and Next.js built LoL Rank Tracker and this portfolio. Tailwind CSS styles LoL Rank Tracker.",
  },
  {
    title: "Backend and data",
    items: ["Laravel", "Node.js", "Express", "REST APIs", "PostgreSQL", "MySQL", "MongoDB"],
    used: "PostgreSQL stores the rank history in LoL Rank Tracker and MySQL backs Velour. My freeCodeCamp back end certificate covers Node.js, Express and REST APIs.",
  },
  {
    title: "Platforms and tools",
    items: ["Git/GitHub", "Vercel", "Netlify", "Postman", "WordPress"],
    used: "GitHub hosts the code for Aid4Odette, Velour and Wings 2 Go. This portfolio runs on Netlify, and the Versace concept on WordPress.",
  },
  {
    title: "AI-assisted development",
    items: ["Claude Code"],
    used: "I use Claude Code as my coding assistant, including for this portfolio. I decide what gets built and approve the changes before they go live.",
  },
  {
    title: "Design and media",
    items: ["Figma", "Framer", "Photoshop", "DaVinci Resolve", "CapCut"],
    used: "Every project now starts as a wireframe in Figma, before any CSS. I edit videos and reels in CapCut and DaVinci Resolve.",
  },
];

/** Hands-on skills rather than tools, so they are not part of the count. */
export const IT_SUPPORT = {
  title: "IT support",
  items: [
    "Hardware and software troubleshooting",
    "PC setup and maintenance",
    "Network connectivity checks",
    "LAN cabling",
  ],
  used: "Practiced over 486 hours as an IT Support Intern at Clark Outsourcing.",
};

export const STACK_COUNT = STACK.reduce((n, g) => n + g.items.length, 0);
