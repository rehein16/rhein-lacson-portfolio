import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/effects/ScrollEffects";
import { css } from "@/styles/projects";
import { PROJECTS, typeLabel } from "@/data/projects";
import ProjectGalleries from "@/components/effects/ProjectGalleries";
import HoverEffects from "@/components/effects/HoverEffects";

export const metadata: Metadata = {
  title: "Projects — RL",
  description:
    "Web development projects by Rhein Lacson — LoL Rank Tracker, Aid4Odette, Versace Brand Concept, Wings 2 Go, and Velour. Web Developer & IT Student.",
  keywords: [
    "Rhein Lacson projects",
    "web development portfolio",
    "LoL Rank Tracker",
    "Next.js project",
    "Aid4Odette",
    "Velour perfume",
    "Wings 2 Go",
    "front-end developer Philippines",
  ],
  openGraph: {
    title: "Projects — Rhein Lacson",
    description:
      "Web development projects: LoL Rank Tracker, Aid4Odette, Versace Brand Concept, Wings 2 Go, Velour e-commerce.",
    images: [
      "https://rheinlacson.netlify.app/assets/images/rl-logo-transparent.png",
    ],
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main-content">
        <div className="page-hero">
          <div className="hero-dots" aria-hidden="true" />
          <div className="container page-hero-inner">
            <span className="eyebrow">Selected Works</span>
            <h1 className="page-title">
              PROJECTS<span style={{ color: "var(--blue-ll)" }}>.</span>
            </h1>
            <p className="page-subtitle">
              Academic and personal projects — each one a lesson, each one a
              step forward. See who it was for, what it does, how it was built
              and how it turned out.
            </p>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <div className="projects-full-grid">
              {PROJECTS.map((p, i) => (
                <article
                  key={p.title}
                  className="project-full-card reveal"
                  aria-labelledby={`project-${i + 1}`}
                >
                  <div className="project-full-visual">
                    <div className="proj-browser">
                      <div className="proj-browser-bar">
                        <span />
                        <span />
                        <span />
                        <span className="proj-browser-url">{p.url}</span>
                      </div>
                      <div className="proj-browser-screen proj-gallery">
                        <div className="gallery-track">
                          {p.images.map(([src, alt]) => (
                            <img
                              key={src}
                              loading="lazy"
                              decoding="async"
                              src={src}
                              alt={alt}
                            />
                          ))}
                        </div>
                        <button
                          className="gallery-prev"
                          aria-label="Previous screenshot"
                        >
                          ‹
                        </button>
                        <button
                          className="gallery-next"
                          aria-label="Next screenshot"
                        >
                          ›
                        </button>
                        <div className="gallery-dots">
                          {p.images.map(([src], n) => (
                            <span
                              key={src}
                              className={n === 0 ? "gdot active" : "gdot"}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="proj-visual-overlay" />
                    {p.live && (
                      <span
                        className="proj-live-badge"
                        style={{ top: "auto", bottom: "14px" }}
                      >
                        Live Site
                      </span>
                    )}
                  </div>
                  <div className="project-full-info">
                    <span className="project-num-label">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="project-full-category">{p.category}</span>
                    <h2 className="project-full-title" id={`project-${i + 1}`}>
                      {p.title}
                    </h2>
                    <p className="project-type">{typeLabel(p)}</p>
                    <p className="project-full-desc">{p.desc}</p>
                    <div className="project-meta-strip">
                      {[
                        ["Period", p.period],
                        ["Role", p.role],
                        ["Status", p.status],
                      ].map(([label, value]) => (
                        <div className="project-meta-item" key={label}>
                          <p className="project-meta-label">{label}</p>
                          <p className="project-meta-val">{value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="proj-stack">
                      {p.stack.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                    {p.live && (
                      <div className="proj-links">
                        <a
                          href={p.live}
                          className="proj-link primary"
                          target="_blank"
                          rel="noopener"
                        >
                          Live Demo ↗
                        </a>
                        {p.github ? (
                          <a
                            href={p.github}
                            className="proj-link secondary"
                            target="_blank"
                            rel="noopener"
                          >
                            GitHub ↗
                          </a>
                        ) : (
                          <span
                            className="proj-link secondary"
                            style={{ cursor: "default", opacity: "0.45" }}
                          >
                            {p.noCode}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="project-details">
                    <section>
                      <h3>What it does</h3>
                      <ul>
                        {p.does.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </section>
                    <section>
                      <h3>How it&apos;s built</h3>
                      <p>{p.built}</p>
                    </section>
                    <section>
                      {p.myPart && (
                        <>
                          <h3>My part</h3>
                          <p>{p.myPart}</p>
                        </>
                      )}
                      <h3>Outcome</h3>
                      <p>{p.outcome}</p>
                    </section>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer variant="c" />
      <ScrollEffects />
      <ProjectGalleries />
      <HoverEffects />
    </>
  );
}
