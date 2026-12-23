"use client";

import { useEffect, useRef } from "react";

/** Home hero: the background dots light up around the cursor. */
export default function HeroSpot() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spot = ref.current;
    const hero = spot?.parentElement;
    if (!spot || !hero) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
      spot.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    hero.addEventListener("pointermove", onMove);
    return () => hero.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={ref} className="hero-spot" aria-hidden="true" />;
}
