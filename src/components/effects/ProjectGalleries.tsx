"use client";

import { useEffect } from "react";

/** Projects page: image sliders with arrows, dots and a 3.5s auto-advance. */
export default function ProjectGalleries() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    document
      .querySelectorAll<HTMLElement>(".proj-gallery")
      .forEach((gallery) => {
        const track = gallery.querySelector<HTMLElement>(".gallery-track");
        const dots = gallery.querySelectorAll<HTMLElement>(".gdot");
        const total = gallery.querySelectorAll(".gallery-track img").length;
        const next = gallery.querySelector<HTMLElement>(".gallery-next");
        const prev = gallery.querySelector<HTMLElement>(".gallery-prev");
        if (!track || !next || !prev || total === 0) return;

        let idx = 0;
        const goTo = (n: number) => {
          idx = (n + total) % total;
          track.style.transform = `translateX(-${idx * 100}%)`;
          dots.forEach((d, i) => d.classList.toggle("active", i === idx));
        };

        const onNext = (e: Event) => {
          e.stopPropagation();
          goTo(idx + 1);
        };
        const onPrev = (e: Event) => {
          e.stopPropagation();
          goTo(idx - 1);
        };
        next.addEventListener("click", onNext);
        prev.addEventListener("click", onPrev);
        const dotHandlers = Array.from(dots).map((d, i) => {
          const fn = () => goTo(i);
          d.addEventListener("click", fn);
          return () => d.removeEventListener("click", fn);
        });
        const timer = setInterval(() => goTo(idx + 1), 3500);

        cleanups.push(() => {
          clearInterval(timer);
          next.removeEventListener("click", onNext);
          prev.removeEventListener("click", onPrev);
          dotHandlers.forEach((fn) => fn());
        });
      });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
