import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/effects/ScrollEffects";
import Typewriter from "@/components/Typewriter";
import HeroSpot from "@/components/effects/HeroSpot";
import ProjectDeck from "@/components/ProjectDeck";
import SkillGrid from "@/components/SkillGrid";

export const metadata: Metadata = {
  title: "Rhein Lacson — Aspiring Front-End Developer & IT Student",
  description:
    "Portfolio of Rhein Lacson — aspiring front-end web developer with IT support experience, 4th-year B.S. IT student at Holy Angel University, Philippines. OJT completed at Clark Outsourcing. Available for work.",
  keywords: [
    "Rhein Lacson",
    "web developer Philippines",
    "front-end developer",
    "IT support Philippines",
    "IT student",
    "Holy Angel University portfolio",
  ],
  openGraph: {
    title: "Rhein Lacson — Aspiring Front-End Developer & IT Student",
    description:
      "Aspiring front-end web developer with IT support experience. Available for work.",
    images: [
      "https://rheinlacson.netlify.app/assets/images/rl-logo-transparent.png",
    ],
    type: "website",
  },
};

/* Short version of the Experience page. Keep the facts the same in both places. */
const BACKGROUND = [
  {
    period: "Jul 2026 — Oct 2026",
    title: "IT Support Intern (OJT)",
    place: "Clark Outsourcing",
    desc: "Completed 486 hours handling employee support tickets, fixing connectivity and device problems, and setting up workstations.",
  },
  {
    period: "Dec 2024 — May 2026",
    title: "Student Aide",
    place: "Holy Angel University",
    desc: "Supported students with the Student Portal, Office 365, MS Teams and Canvas, and guided foreign students through admission.",
  },
  {
    period: "Expected 2027",
    title: "B.S. Information Technology",
    place: "Holy Angel University",
    desc: "Major in Web Development. Dean’s Lister, 2023 – present.",
  },
];

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <section id="hero">
          <div className="hero-dots" aria-hidden="true" />
          <HeroSpot />
          <div className="hero-content">
            <span className="hero-greeting">Hey there, I'm</span>
            <h1 className="hero-name" aria-label="Rhein.">
              {[..."RHEIN"].map((letter) => (
                <span key={letter} aria-hidden="true">
                  {letter}
                </span>
              ))}
              <span className="accent" aria-hidden="true">
                .
              </span>
            </h1>
            <p className="hero-role">Web Developer · IT Support</p>
            <Typewriter />
            <p className="hero-sub">
              Holy Angel University · B.S. Information Technology · 4th Year ·
              Philippines
            </p>
            <div className="hero-cta">
              <Link href="/projects" className="btn-primary">
                View My Work →
              </Link>{" "}
              <a
                href="/assets/Resume-Rhein-Lacson.pdf"
                className="btn-ghost"
                download="Resume-Rheinel-Lacson.pdf"
              >
                Resume PDF ↓
              </a>{" "}
              <Link href="/contact" className="btn-ghost">
                Let's Talk
              </Link>
            </div>
            <div className="hero-badge" role="status">
              <span className="badge-dot" aria-hidden="true" /> Available for
              Work
            </div>
          </div>
        </section>
        <section className="section" id="experience">
          <div className="container">
            <span className="eyebrow reveal">01 — Background</span>
            <h2 className="section-title reveal">
              EXPERIENCE
              <br />
              <em>&amp; EDUCATION</em>
            </h2>
            <div className="job-list">
              {BACKGROUND.map((job) => (
                <article key={job.title} className="job reveal">
                  <p className="job-period">{job.period}</p>
                  <div>
                    <h3>{job.title}</h3>
                    <p className="job-place">{job.place}</p>
                  </div>
                  <p className="job-desc">{job.desc}</p>
                </article>
              ))}
            </div>
            <Link href="/experience" className="btn-ghost reveal">
              See Full Experience →
            </Link>
          </div>
        </section>
        <section className="section" id="about">
          <div className="container">
            <div className="about-grid">
              <div className="about-left">
                <span className="eyebrow reveal">02 — Who I Am</span>
                <h2 className="about-label reveal">ABOUT</h2>
                <p className="about-sub reveal">
                  I'm <strong>Rhein Lacson</strong>, a 4th-year B.S. Information
                  Technology student at <strong>Holy Angel University</strong>.
                  I'm an aspiring front-end developer who loves turning ideas
                  into real, working websites — from layout to deployment. I also
                  use <strong>AI-assisted development</strong> with Claude Code.
                </p>
                <p className="about-sub reveal">
                  I recently completed my OJT as an{" "}
                  <strong>IT Support Intern at Clark Outsourcing</strong>, where
                  I learned to diagnose and fix computer hardware and software
                  problems. I'm now available for work, mainly in{" "}
                  <strong>web development</strong>, and I'm also ready to take
                  on an IT support role.
                </p>
                <div className="about-stats reveal">
                  <div className="stat">
                    <span className="stat-num">5</span>
                    <span className="stat-label">Projects Built</span>
                  </div>
                  <div className="stat">
                    <span className="stat-num">9</span>
                    <span className="stat-label">Certifications</span>
                  </div>
                  <div className="stat">
                    <span className="stat-num">'27</span>
                    <span className="stat-label">Expected Grad</span>
                  </div>
                </div>
                <div
                  style={{ display: "flex", gap: "12px", marginTop: "32px" }}
                  className="reveal"
                >
                  <Link href="/projects" className="btn-primary">
                    Explore Works →
                  </Link>{" "}
                  <Link href="/experience" className="btn-ghost">
                    View Resume
                  </Link>
                </div>
                <div className="about-focus reveal">
                  <p>Currently Focused On</p>
                  <ul>
                    <li>Looking for a web development role, also open to IT support</li>
                    <li>Building more projects to grow my portfolio</li>
                    <li>Deepening React &amp; JavaScript skills</li>
                  </ul>
                </div>
              </div>
              <div className="about-right reveal">
                <div className="about-photo-frame">
                  <img
                    src="/assets/images/rheinel-photo-clean.webp"
                    alt="Rhein Lacson"
                    loading="lazy"
                  />
                </div>
                <div className="about-info-card">
                  <div className="info-row">
                    <span className="info-key">Status</span>
                    <span className="info-val">
                      <span className="info-dot" />
                      Available for Work
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-key">Role</span>
                    <span className="info-val">
                      Web Developer · IT Support
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-key">School</span>
                    <span className="info-val">Holy Angel University</span>
                  </div>
                  <div className="info-row">
                    <span className="info-key">Location</span>
                    <span className="info-val">Philippines</span>
                  </div>
                  <div className="info-row">
                    <span className="info-key">Email</span>
                    <span className="info-val">
                      <a
                        href="mailto:rfmlacson.16@gmail.com"
                        className="footer-social"
                      >
                        rfmlacson.16@gmail.com
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="skills-band">
          <div className="container">
            <div className="skills-band-inner reveal">
              <span className="skills-band-label">What I Can Do</span>
              <SkillGrid />
              <Link href="/stack" className="btn-ghost skills-more">
                See My Full Stack →
              </Link>
            </div>
          </div>
        </div>
        <section className="section section-alt" id="projects">
          <div className="container">
            <span className="eyebrow reveal">03 — Highlighted Work</span>
            <h2 className="section-title reveal">
              FEATURED
              <br />
              <em>PROJECTS</em>
            </h2>
            <ProjectDeck />
            <div className="see-more-strip reveal">
              <p>Read how each one was made</p>
              <Link href="/projects" className="btn-ghost">
                View All Projects →
              </Link>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <span className="eyebrow reveal">04 — Credentials</span>
            <h2 className="section-title reveal">
              CERTIFI<em>CATIONS</em>
            </h2>
            <p className="cert-intro reveal">
              9 credentials across development, design, SEO, and AI.
            </p>
            <div className="cert-tease-grid">
              <a
                href="https://www.freecodecamp.org/certification/rheinlacson/back-end-development-and-apis"
                target="_blank"
                rel="noopener"
                className="cert-tease-card reveal"
              >
                <p className="cert-tease-issuer">freeCodeCamp</p>
                <p className="cert-tease-name">
                  Back End Development &amp; APIs
                </p>
                <p className="cert-tease-date">Verify credential ↗</p>
              </a>{" "}
              <a
                href="https://www.freecodecamp.org/certification/rheinlacson/javascript-algorithms-and-data-structures"
                target="_blank"
                rel="noopener"
                className="cert-tease-card reveal"
              >
                <p className="cert-tease-issuer">freeCodeCamp</p>
                <p className="cert-tease-name">
                  JavaScript Algorithms &amp; Data Structures
                </p>
                <p className="cert-tease-date">Verify credential ↗</p>
              </a>{" "}
              <a
                href="https://app-na2.hubspot.com/academy/achievements/v2gbdzhp/en/1/rheinel-fred-lacson/seo-ii"
                target="_blank"
                rel="noopener"
                className="cert-tease-card reveal"
              >
                <p className="cert-tease-issuer">HubSpot Academy</p>
                <p className="cert-tease-name">SEO II</p>
                <p className="cert-tease-date">Verify credential ↗</p>
              </a>
            </div>
            <div
              style={{ textAlign: "center", marginTop: "32px" }}
              className="reveal"
            >
              <p className="cert-more">+ 6 more credentials</p>
              <Link href="/experience#credentials" className="btn-ghost">
                View All 9 Certifications →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer variant="a" />
      <ScrollEffects />
    </>
  );
}
