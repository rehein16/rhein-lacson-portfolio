"use client";

import { useEffect, useState } from "react";
import Grainient from "@/components/Grainient/Grainient";

type Theme = "dark" | "light";

/*
 * Site colors only (no orange). The first color is the page background,
 * so the gradient blends into the rest of the design.
 *   dark  → --black … a muted step of --blue
 *   light → --black … --black-4 (the light theme's own palette)
 */
const PALETTES: Record<Theme, string[]> = {
  dark: ["#050918", "#080e22", "#0c1530", "#111d3e", "#17295a"],
  light: ["#f0f4ff", "#e4ecff", "#d6e4ff", "#c4d6ff", "#b3caff"],
};

/** Full-screen animated grain gradient that sits behind every page. */
export default function GrainBackground() {
  const [theme, setTheme] = useState<Theme>("dark");

  // follow the theme toggle (data-theme on <html>)
  useEffect(() => {
    const root = document.documentElement;
    const read = () =>
      setTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grain-bg" aria-hidden="true">
      <Grainient
        colors={PALETTES[theme]}
        angle={55}
        flow={0.8}
        silk={0.35}
        speed={0.6}
        grainAmount={0.08}
        grainSize={1.2}
        clickSwirl={false}
        dpr={1.5}
      />
    </div>
  );
}
