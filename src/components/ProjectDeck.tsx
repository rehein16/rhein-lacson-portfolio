"use client";

import Link from "next/link";
import { useState } from "react";
import { PROJECTS, typeLabel } from "@/data/projects";

const TOTAL = PROJECTS.length;
const pad = (n: number) => String(n).padStart(2, "0");

/** Home page: stacked project screenshots with previous / next arrows. */
export default function ProjectDeck() {
  const [current, setCurrent] = useState(0);
  const step = (by: number) => setCurrent((c) => (c + by + TOTAL) % TOTAL);
  const p = PROJECTS[current];

  return (
    <div className="stacked-deck-wrapper reveal">
      <div className="stacked-deck">
        {PROJECTS.map((project, i) => {
          const depth = (i - current + TOTAL) % TOTAL;
          return (
            <div
              key={project.title}
              className="stack-card"
              data-depth={Math.min(depth, 2)}
              style={{ zIndex: TOTAL - depth }}
              aria-hidden={depth !== 0}
              onClick={depth === 0 ? () => step(1) : undefined}
            >
              <div className="stack-card-browser-bar">
                <span />
                <span />
                <span />
                <span className="proj-browser-url">{project.url}</span>
              </div>
              <div className="stack-card-img">
                <img
                  loading="lazy"
                  decoding="async"
                  src={project.images[0][0]}
                  alt={project.images[0][1]}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="stack-info-panel">
        {/* the key restarts the fade-in each time the project changes */}
        <div className="stack-info-content" key={p.title}>
          <p className="stack-info-category">
            {typeLabel(p)} · {p.category}
          </p>
          <h3 className="proj-title stack-info-title">{p.title}</h3>
          <p className="stack-info-desc">{p.short}</p>
          <div className="proj-stack stack-info-stack">
            {p.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="proj-links stack-info-links">
            {p.live ? (
              <a
                href={p.live}
                className="proj-link primary"
                target="_blank"
                rel="noopener"
              >
                Live Demo ↗
              </a>
            ) : (
              <Link href="/projects" className="proj-link primary">
                View Details →
              </Link>
            )}
            {p.github && (
              <a
                href={p.github}
                className="proj-link secondary"
                target="_blank"
                rel="noopener"
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
        <div className="deck-nav">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => step(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => step(1)}
          >
            →
          </button>
          <span className="deck-count" aria-hidden="true">
            {pad(current + 1)} / {pad(TOTAL)}
          </span>
          <span className="sr-only" aria-live="polite">
            {`Project ${current + 1} of ${TOTAL}: ${p.title}`}
          </span>
        </div>
      </div>
    </div>
  );
}
