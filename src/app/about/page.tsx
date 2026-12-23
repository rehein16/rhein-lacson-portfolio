import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/effects/ScrollEffects";
import { css } from "@/styles/about";
import AboutEffects from "@/components/effects/AboutEffects";
import { PROOF } from "@/data/skills";

export const metadata: Metadata = {
  title: "About — RL",
  description:
    "About Rhein Lacson — aspiring front-end web developer with IT support experience, 4th-year B.S. IT student at Holy Angel University. Background, skills, and interests.",
  keywords: [
    "Rhein Lacson about",
    "IT student Holy Angel University",
    "front-end developer Philippines",
    "web developer bio",
  ],
  openGraph: {
    title: "About — Rhein Lacson",
    description:
      "Aspiring front-end developer & IT student. Background, projects, certifications, and personal interests.",
    images: [
      "https://rheinlacson.netlify.app/assets/images/rl-logo-transparent.png",
    ],
    type: "website",
  },
};

const SKILLS: { title: string; items: [name: string, use: string][] }[] = [
  {
    title: "Design & Tools",
    items: [
      ["Figma", PROOF.figma],
      ["Photoshop", PROOF.photoshop],
      ["Framer", PROOF.framer],
      ["DaVinci Resolve", PROOF.davinci],
      ["CapCut", PROOF.capcut],
    ],
  },
  {
    title: "Front-End Development",
    items: [
      ["HTML5 and CSS3", PROOF.htmlCss],
      ["JavaScript", PROOF.javascript],
      ["React", PROOF.react],
      ["AI-assisted development with Claude Code", PROOF.claudeCode],
    ],
  },
  {
    title: "Back-End & Other",
    items: [
      ["Node.js", PROOF.node],
      ["MySQL", PROOF.mysql],
      ["Git & GitHub", PROOF.github],
      ["SEO", PROOF.seo],
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main-content">
        <div className="page-hero">
          <div className="hero-dots" aria-hidden="true" />
          <div className="container page-hero-inner">
            <span className="eyebrow">Who I Am</span>
            <h1 className="page-title">
              ABOUT<span style={{ color: "var(--blue-ll)" }}>.</span>
            </h1>
            <p className="page-subtitle">
              Aspiring front-end developer and lifelong learner — 4th year B.S.
              IT at Holy Angel University. Here's the full picture.
            </p>
          </div>
        </div>
        <section className="about-editorial reveal">
          <div className="editorial-headline">
            <h2 className="editorial-headline-main">
              Rhein is an <em>Aspiring</em>
              <br />
              Front-End Developer.
            </h2>
            <p className="editorial-sub">
              4th Year · B.S. Information Technology · Holy Angel University ·
              Philippines
            </p>
          </div>
          <div className="editorial-photo-wrap">
            <img
              decoding="async"
              src="/assets/images/rhein_cutout.webp"
              alt="Rhein Lacson"
            />
          </div>
          <div className="editorial-info-strip">
            <div className="editorial-name-block">
              <span className="editorial-name">Rhein Lacson</span>{" "}
              <span className="editorial-role">
                Available for Work — Web Developer
              </span>
            </div>
            <div className="editorial-facts">
              <div className="editorial-fact">
                <span className="editorial-fact-num">5</span>{" "}
                <span className="editorial-fact-label">Projects</span>
              </div>
              <div className="editorial-fact">
                <span className="editorial-fact-num">9</span>{" "}
                <span className="editorial-fact-label">Certifications</span>
              </div>
              <div className="editorial-fact">
                <span className="editorial-fact-num">'27</span>{" "}
                <span className="editorial-fact-label">Grad Year</span>
              </div>
            </div>
          </div>
          <hr className="editorial-rule" />
          <div className="editorial-bio-grid reveal">
            <div className="editorial-bio-col" data-num="01">
              <span className="editorial-bio-label">Background</span>
              <p className="editorial-bio-text">
                I'm a 4th-year B.S. Information Technology student at{" "}
                <strong>Holy Angel University</strong> in the Philippines. An
                aspiring front-end developer who loves turning ideas into real,
                working websites — from the first wireframe to deployment.
              </p>
            </div>
            <div className="editorial-bio-col" data-num="02">
              <span className="editorial-bio-label">How I Got Here</span>
              <p className="editorial-bio-text">
                It started with curiosity — tinkering with HTML, breaking
                things, fixing them, and slowly getting better. I've built real
                projects from scratch through academic work and personal
                learning, and I'm always working on something new.
              </p>
            </div>
            <div className="editorial-bio-col" data-num="03">
              <span className="editorial-bio-label">Where I'm Headed</span>
              <p className="editorial-bio-text">
                I'm looking for a role in <strong>web development</strong>, where
                I can keep building and growing. My OJT as an{" "}
                <strong>IT Support Intern at Clark Outsourcing</strong> also
                taught me to tackle computer hardware and software problems, so
                I'm ready for IT support work too.
              </p>
            </div>
          </div>
          <div className="editorial-meta reveal">
            <div className="editorial-meta-item">
              <strong>School</strong> <span>Holy Angel University</span>
            </div>
            <div className="editorial-meta-item">
              <strong>Course</strong> <span>B.S. Information Technology</span>
            </div>
            <div className="editorial-meta-item">
              <strong>Year Level</strong> <span>4th Year</span>
            </div>
            <div className="editorial-meta-item">
              <strong>Location</strong> <span>Philippines</span>
            </div>
            <div className="editorial-meta-item">
              <strong>Email</strong>{" "}
              <a href="mailto:rfmlacson.16@gmail.com">rfmlacson.16@gmail.com</a>
            </div>
          </div>
          <div className="editorial-cta reveal">
            <Link href="/projects" className="btn-primary">
              View My Work →
            </Link>{" "}
            <Link href="/experience" className="btn-ghost">
              View Resume
            </Link>
            <div className="editorial-cta-line" />
            <span className="editorial-cta-tagline">
              Continuous Improvement. Relentless.
            </span>
          </div>
        </section>
        <section className="section section-alt">
          <div className="container">
            <span className="eyebrow reveal">Technical Skills</span>
            <h2 className="section-title reveal">
              WHAT I<br />
              <em>CAN DO</em>
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
                gap: "48px",
                marginTop: "48px",
              }}
              className="reveal"
            >
              {SKILLS.map((group) => (
                <div key={group.title}>
                  <h3 className="skill-category-label">{group.title}</h3>
                  <dl className="skill-uses">
                    {group.items.map(([name, use]) => (
                      <div key={name}>
                        <dt>{name}</dt>
                        <dd>{use}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <span className="eyebrow reveal">04 — Story</span>
            <h2 className="section-title reveal">
              MY
              <br />
              <em>JOURNEY</em>
            </h2>
            <p
              style={{
                fontSize: "0.88rem",
                color: "var(--white-3)",
                marginTop: "12px",
                maxWidth: "500px",
              }}
              className="reveal"
            >
              From first line of HTML to building real projects — every step
              that got me here.
            </p>
            <div className="timeline-wrap reveal">
              <div className="timeline-spine" />
              <div className="timeline-item">
                <span className="timeline-year">2023</span>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <span className="timeline-tag">Origin</span>
                  <h3 className="timeline-title">The First &lt;div&gt;</h3>
                  <p className="timeline-desc">
                    Enrolled at <strong>Holy Angel University</strong> taking
                    B.S. Information Technology. Wrote my first lines of HTML
                    and CSS — mostly copy-pasted, mostly broken. Got hooked
                    anyway.
                  </p>
                  <div className="timeline-pills">
                    <span className="timeline-pill">HTML</span>{" "}
                    <span className="timeline-pill">CSS</span>{" "}
                    <span className="timeline-pill">1st Year</span>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-year">2023</span>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <span className="timeline-tag">Growth</span>
                  <h3 className="timeline-title">JavaScript Clicked</h3>
                  <p className="timeline-desc">
                    Pushed past static pages into real interactivity. Started
                    building things from scratch — layouts, components, logic.
                    Began chasing certifications to fill knowledge gaps fast.
                  </p>
                  <div className="timeline-pills">
                    <span className="timeline-pill">JavaScript</span>{" "}
                    <span className="timeline-pill">Figma</span>{" "}
                    <span className="timeline-pill">UI/UX</span>{" "}
                    <span className="timeline-pill">1st Year</span>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-year">2024</span>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <span className="timeline-tag">Building</span>
                  <h3 className="timeline-title">First Real Project</h3>
                  <p className="timeline-desc">
                    Shipped <strong>Aid4Odette</strong>, a donation website
                    concept for school. Started caring about craft, not just completion.
                  </p>
                  <div className="timeline-pills">
                    <span className="timeline-pill">HTML</span>{" "}
                    <span className="timeline-pill">CSS</span>{" "}
                    <span className="timeline-pill">Bootstrap</span>{" "}
                    <span className="timeline-pill">2nd Year</span>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-year">2025</span>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <span className="timeline-tag">Levelling Up</span>
                  <h3 className="timeline-title">Deeper, Faster, Better</h3>
                  <p className="timeline-desc">
                    Expanded into digital marketing, SEO, and design thinking —
                    understanding the full picture beyond code. Shipped{" "}
                    <strong>Wings 2 Go</strong>, a restaurant site with ordering
                    flow, and built this portfolio. Every project a lesson, every
                    bug a step forward.
                  </p>
                  <div className="timeline-pills">
                    <span className="timeline-pill">Node.js</span>{" "}
                    <span className="timeline-pill">SEO</span>{" "}
                    <span className="timeline-pill">Marketing</span>{" "}
                    <span className="timeline-pill">Photoshop</span>{" "}
                    <span className="timeline-pill">DaVinci</span>{" "}
                    <span className="timeline-pill">CapCut</span>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-year">2026</span>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <span className="timeline-tag">Certified</span>
                  <h3 className="timeline-title">Two Developer Certifications</h3>
                  <p className="timeline-desc">
                    Earned <strong>Back End Development and APIs</strong> and{" "}
                    <strong>JavaScript Algorithms and Data Structures</strong>{" "}
                    from freeCodeCamp in February.
                  </p>
                  <div className="timeline-pills">
                    <span className="timeline-pill">freeCodeCamp</span>{" "}
                    <span className="timeline-pill">JavaScript</span>{" "}
                    <span className="timeline-pill">APIs</span>{" "}
                    <span className="timeline-pill">3rd Year</span>
                  </div>
                </div>
              </div>
              <div className="timeline-item is-now">
                <span className="timeline-year">Now</span>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <span className="timeline-tag">Current</span>
                  <h3 className="timeline-title">Available for Work</h3>
                  <p className="timeline-desc">
                    Completed my OJT as an{" "}
                    <strong>IT Support Intern at Clark Outsourcing</strong>,
                    diagnosing and fixing computer hardware and software
                    problems. Now looking for a web development role, and open
                    to IT support too. The story's still being written.
                  </p>
                  <div className="timeline-pills">
                    <span className="timeline-pill">Web Development</span>{" "}
                    <span className="timeline-pill">IT Support</span>{" "}
                    <span className="timeline-pill">4th Year</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section section-alt">
          <div className="container">
            <span className="eyebrow reveal">Beyond Code</span>
            <h2 className="section-title reveal">
              INTERESTS &amp;
              <br />
              <em>HOBBIES</em>
            </h2>
            <p
              style={{
                fontSize: "0.88rem",
                color: "var(--white-3)",
                marginTop: "12px",
                maxWidth: "540px",
              }}
              className="reveal"
            >
              When I'm not in front of a screen building things, here's where
              you'll find me.
            </p>
            <div
              className="interests-grid reveal"
              style={{ marginTop: "36px" }}
            >
              <div className="interest-card">
                <span className="interest-icon">🏀</span>{" "}
                <span className="interest-label">Sports</span>{" "}
                <span className="interest-name">Basketball</span>{" "}
                <span className="interest-desc">
                  Court's where I recharge. Ball is life — pickup games or
                  watching the pros.
                </span>
              </div>
              <div className="interest-card">
                <span className="interest-icon">🏐</span>{" "}
                <span className="interest-label">Sports</span>{" "}
                <span className="interest-name">Volleyball</span>{" "}
                <span className="interest-desc">
                  Another court, another team. Big fan of the setter life.
                </span>
              </div>
              <div className="interest-card">
                <span className="interest-icon">🎬</span>{" "}
                <span className="interest-label">Currently Watching</span>{" "}
                <span className="interest-name">MCU Marathon</span>{" "}
                <span className="interest-desc">
                  Every film in order — gearing up for Avengers: Doomsday. No
                  spoilers.
                </span>
              </div>
              <div className="interest-card">
                <span className="interest-icon">📺</span>{" "}
                <span className="interest-label">Lifestyle</span>{" "}
                <span className="interest-name">Binge-Watching</span>{" "}
                <span className="interest-desc">
                  Movies and series marathons are a regular thing. Popcorn
                  mandatory.
                </span>
              </div>
              <div className="interest-card">
                <span className="interest-icon">🎨</span>{" "}
                <span className="interest-label">Creative</span>{" "}
                <span className="interest-name">UI/UX Design</span>{" "}
                <span className="interest-desc">
                  Design is where craft meets empathy — always studying what
                  makes interfaces feel right.
                </span>
              </div>
              <div className="interest-card">
                <span className="interest-icon">📸</span>{" "}
                <span className="interest-label">Creative</span>{" "}
                <span className="interest-name">Photography</span>{" "}
                <span className="interest-desc">
                  Framing moments, finding light. Composition rules I apply to
                  UI too.
                </span>
              </div>
              <div className="interest-card">
                <span className="interest-icon">🎮</span>{" "}
                <span className="interest-label">Lifestyle</span>{" "}
                <span className="interest-name">Gaming</span>{" "}
                <span className="interest-desc">
                  Good games tell better stories than most films. A true
                  believer.
                </span>
              </div>
              <div className="interest-card">
                <span className="interest-icon">☕</span>{" "}
                <span className="interest-label">Fuel</span>{" "}
                <span className="interest-name">Coffee &amp; Deep Work</span>{" "}
                <span className="interest-desc">
                  A good cup and a focus session — that's the setup. Every time.
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer variant="b" />
      <ScrollEffects />
      <AboutEffects />
    </>
  );
}
