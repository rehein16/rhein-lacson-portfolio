"use client";

import { useEffect } from "react";

/**
 * Scroll-triggered reveals + skill bars.
 * Works on the markup already rendered by the page (adds/removes CSS classes), same as the original script.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const observers: IntersectionObserver[] = [];

    /* 1) elements that already carry .reveal in the markup → .visible */
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            timers.push(
              setTimeout(() => entry.target.classList.add("visible"), i * 70),
            );
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    observers.push(revealObs);
    const initial = Array.from(document.querySelectorAll(".reveal"));
    initial.forEach((el) => revealObs.observe(el));
    initial.forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        timers.push(setTimeout(() => el.classList.add("visible"), i * 60));
      }
    });

    /* 2) common blocks get .reveal (+ stagger delay) and → .revealed */
    const targets = Array.from(
      document.querySelectorAll(
        ".section-title, .about-grid, .skill-card, .proj-card, .cert-card, .timeline-item, .contact-form",
      ),
    );
    targets.forEach((el, i) => {
      el.classList.add("reveal");
      if (i % 3 === 1) el.classList.add("reveal-delay-1");
      if (i % 3 === 2) el.classList.add("reveal-delay-2");
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    observers.push(io);
    targets.forEach((el) => io.observe(el));

    /* 3) skill bars fill when #skillsSection scrolls into view */
    const skillSection = document.getElementById("skillsSection");
    if (skillSection) {
      const so = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target
              .querySelectorAll<HTMLElement>(".skill-bar-fill")
              .forEach((bar) => {
                bar.style.width = (bar.getAttribute("data-w") ?? "0") + "%";
              });
          });
        },
        { threshold: 0.2 },
      );
      observers.push(so);
      so.observe(skillSection);
    }

    return () => {
      observers.forEach((o) => o.disconnect());
      timers.forEach(clearTimeout);
    };
  }, []);

  return null;
}
