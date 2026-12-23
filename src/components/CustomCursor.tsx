"use client";

import { useEffect, useRef } from "react";

const HOVER_SELECTOR =
  'a,button,[role="button"],input,textarea,.tool-pill,.proj-card,.cert-tease-card,.nav-link,.contact-quick-item';

/** Dot + trailing ring that follow the mouse (hidden on touch devices by CSS). */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = -100,
      my = -100,
      rx = -100,
      ry = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
    };
    const loop = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      raf = requestAnimationFrame(loop);
    };
    const cls = document.body.classList;
    const onOver = (e: MouseEvent) => {
      if ((e.target as Element).closest?.(HOVER_SELECTOR)) cls.add("cur-hover");
    };
    const onOut = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.(HOVER_SELECTOR);
      if (el && !el.contains(e.relatedTarget as Node | null))
        cls.remove("cur-hover");
    };
    const onDown = () => cls.add("cur-click");
    const onUp = () => cls.remove("cur-click");

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      cls.remove("cur-hover", "cur-click");
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />
    </>
  );
}
