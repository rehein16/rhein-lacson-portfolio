"use client";

import { useEffect } from "react";

/** About page: timeline items slide in one by one. */
export default function AboutEffects() {
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const items = document.querySelectorAll<HTMLElement>(".timeline-item");
    items.forEach((item, i) => {
      item.style.opacity = "0";
      item.style.transform = "translateX(-18px)";
      item.style.transition = `opacity 0.55s ease ${i * 0.12}s, transform 0.55s cubic-bezier(0.23,1,0.32,1) ${i * 0.12}s`;
    });
    const tlObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translateX(0)";
            tlObs.unobserve(el);
          }
        });
      },
      { threshold: 0.15 },
    );
    observers.push(tlObs);
    items.forEach((item) => tlObs.observe(item));

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return null;
}
