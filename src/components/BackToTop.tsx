"use client";

import { useEffect, useState } from "react";

const easeInOutQuart = (t: number) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - 8 * --t * t * t * t;

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const start = window.scrollY || document.documentElement.scrollTop;
    const duration = 700;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // "instant" so the page-wide CSS smooth-scroll does not fight this eased animation
      window.scrollTo({
        top: start * (1 - easeInOutQuart(progress)),
        behavior: "instant",
      });
      if (elapsed < duration) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <button
      id="backToTop"
      className={visible ? "visible" : undefined}
      aria-label="Back to top"
      onClick={scrollToTop}
    >
      ↑
    </button>
  );
}
