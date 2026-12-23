"use client";

import { useState, type ReactNode } from "react";
import { PROOF } from "@/data/skills";

type Skill = { name: string; proof: string; icon: ReactNode };

const img = (file: string, className?: string) => (
  <img
    loading="lazy"
    decoding="async"
    src={`/assets/images/${file}`}
    alt=""
    className={className}
  />
);

const SKILLS: Skill[] = [
  {
    name: "Figma",
    proof: PROOF.figma,
    icon: img("figma.png"),
  },
  {
    name: "Framer",
    proof: PROOF.framer,
    icon: img("framer.png", "icon-dark"),
  },
  {
    name: "Photoshop",
    proof: PROOF.photoshop,
    icon: img("photoshop.png"),
  },
  {
    name: "HTML5",
    proof: PROOF.htmlCss,
    icon: img("html5.png"),
  },
  { name: "CSS3", proof: PROOF.htmlCss, icon: img("css.png") },
  {
    name: "JavaScript",
    proof: PROOF.javascript,
    icon: img("javascript.png"),
  },
  {
    name: "React",
    proof: PROOF.react,
    icon: img("react.png"),
  },
  {
    name: "Node.js",
    proof: PROOF.node,
    icon: img("nodejs.png"),
  },
  {
    name: "MySQL",
    proof: PROOF.mysql,
    icon: img("mysql.png", "icon-dim"),
  },
  {
    name: "Git",
    proof: PROOF.git,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M23.55 10.93L13.07.45a1.55 1.55 0 0 0-2.19 0L8.71 2.63l2.76 2.76a1.84 1.84 0 0 1 2.33 2.34l2.66 2.66a1.84 1.84 0 1 1-1.1 1.04l-2.48-2.48v6.51a1.84 1.84 0 1 1-1.51-.05V9.01a1.84 1.84 0 0 1-1-2.41L7.63 3.87.45 11.05a1.55 1.55 0 0 0 0 2.19L10.93 23.72a1.55 1.55 0 0 0 2.19 0L23.55 13.12a1.55 1.55 0 0 0 0-2.19z"
          fill="#F05032"
        />
      </svg>
    ),
  },
  {
    name: "GitHub",
    proof: PROOF.github,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 .3C5.37.3 0 5.67 0 12.3c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 24 12.3C24 5.67 18.63.3 12 .3z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "SEO",
    proof: PROOF.seo,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" strokeLinecap="round">
        <circle
          cx="10"
          cy="10"
          r="7"
          fill="none"
          stroke="#4f8ef7"
          strokeWidth="2"
        />
        <path d="M15.5 15.5L22 22" stroke="#4f8ef7" strokeWidth="2.5" />
        <path d="M7 10h6M10 7v6" stroke="#93c5fd" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Marketing",
    proof: PROOF.marketing,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"
          fill="#f97316"
        />
      </svg>
    ),
  },
  {
    name: "DaVinci",
    proof: PROOF.davinci,
    icon: img("davinci.webp"),
  },
];

/** Home page: press a skill to see where it was used. */
export default function SkillGrid() {
  const [active, setActive] = useState(5); // JavaScript

  return (
    <>
      <div className="skill-grid-row">
        {SKILLS.map((s, i) => (
          <button
            key={s.name}
            type="button"
            className="skill-card"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <span className="skill-card-icon">{s.icon}</span>
            <span className="skill-card-name">{s.name}</span>
          </button>
        ))}
      </div>
      <p className="skill-proof" aria-live="polite">
        <b>{SKILLS[active].name}.</b> {SKILLS[active].proof}
      </p>
    </>
  );
}
