import type { Metadata } from "next";
import Link from "next/link";
import EditSamples from "@/components/EditSamples";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/effects/ScrollEffects";

export const metadata: Metadata = {
  title: "Services — RL",
  description:
    "What Rhein Lacson offers: websites and web apps, front-end development, UI/UX design, video and reel editing, IT support and SEO. Based in Pampanga, Philippines.",
  openGraph: {
    title: "Services — Rhein Lacson",
    description:
      "Websites and web apps, front-end development, UI/UX design, video and reel editing, IT support and SEO.",
    images: [
      "https://rheinlacson.netlify.app/assets/images/rl-logo-transparent.png",
    ],
    type: "website",
  },
};

const SERVICES = [
  {
    title: "Websites and web apps",
    desc: "I design and build complete sites, from the first wireframe to a version people can use.",
    points: [
      "Business sites, landing pages and online stores",
      "Full-stack apps with a database",
      "Layouts that work on phones, tablets and desktops",
      "AI-assisted development with Claude Code",
    ],
    proof: "See LoL Rank Tracker, Velour and Wings 2 Go",
    href: "/projects",
  },
  {
    title: "Front-end development",
    desc: "Already have a design or a team? I turn layouts into clean, responsive code.",
    points: [
      "React, Next.js and TypeScript",
      "Plain HTML, CSS and JavaScript",
      "Fixes and improvements to an existing site",
    ],
    proof: "See everything I work with",
    href: "/stack",
  },
  {
    title: "UI/UX design",
    desc: "I plan the screens in Figma first, so you can see and change the idea before it is built.",
    points: [
      "Wireframes and page layouts",
      "Clickable prototypes",
      "Refreshing the look of a current site",
    ],
    proof: "See my design certificates",
    href: "/experience#credentials",
  },
  {
    title: "Video and reel editing",
    desc: "I turn raw or long footage into videos people want to finish, edited in CapCut and DaVinci Resolve.",
    points: [
      "Ads and promo videos for businesses",
      "Short clips cut from longer videos",
      "Reels and other short videos",
      "Longer edits, such as short films",
    ],
    proof: "See my design and media tools",
    href: "/stack",
    samples: true,
  },
  {
    title: "IT support",
    desc: "I keep computers and people working. I completed 486 hours as an IT Support Intern at Clark Outsourcing.",
    points: [
      "Hardware and software troubleshooting",
      "PC setup, backups, cleaning and reformatting",
      "Network connectivity checks and LAN cabling",
    ],
    proof: "Read about my internship",
    href: "/experience",
  },
  {
    title: "SEO",
    desc: "I help search engines understand your pages, so the right people can find them.",
    points: [
      "Page titles and descriptions",
      "Clear headings and page structure",
      "Keyword research for your pages",
    ],
    proof: "See my HubSpot SEO certificates",
    href: "/experience#credentials",
  },
];

export default function ServicesPage() {
  return (
    <>
      <main id="main-content">
        <div className="page-hero">
          <div className="hero-dots" aria-hidden="true" />
          <div className="container page-hero-inner">
            <span className="eyebrow">Work with me</span>
            <h1 className="page-title">
              SERVICES<span style={{ color: "var(--blue-ll)" }}>.</span>
            </h1>
            <p className="page-subtitle">
              Web development first. I also offer design, video editing, IT
              support and SEO.
            </p>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <div className="offer-list">
              {SERVICES.map((s) => (
                <article key={s.title} className="offer reveal">
                  <div>
                    <h2>{s.title}</h2>
                    <p>{s.desc}</p>
                    <Link href={s.href} className="offer-proof">
                      {s.proof} →
                    </Link>
                  </div>
                  <ul className="offer-points">
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {s.samples && <EditSamples />}
                </article>
              ))}
              <div className="offer-next reveal">
                <p>Tell me what you need and I'll get back to you within 24 hours.</p>
                <Link href="/contact" className="btn-primary">
                  Contact Me →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer variant="c" />
      <ScrollEffects />
    </>
  );
}
