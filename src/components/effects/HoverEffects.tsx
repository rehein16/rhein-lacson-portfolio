"use client";

import { useEffect } from "react";

/**
 * Projects page: flashlight beam + reverse-magnet hover effects on the screenshots.
 */
export default function HoverEffects() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(
      el: HTMLElement,
      type: K,
      fn: (e: HTMLElementEventMap[K]) => void,
    ) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    // global flashlight dot that follows the mouse over flashlight areas
    const cursorDot = document.createElement("div");
    cursorDot.className = "flashlight-cursor";
    document.body.appendChild(cursorDot);
    cleanups.push(() => cursorDot.remove());

    const initFlashlight = (el: HTMLElement) => {
      el.classList.add("photo-flashlight");
      const beam = document.createElement("div");
      beam.className = "flashlight-beam";
      el.appendChild(beam);
      cleanups.push(() => {
        beam.remove();
        el.classList.remove("photo-flashlight");
      });

      on(el, "mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        beam.style.left = e.clientX - rect.left + "px";
        beam.style.top = e.clientY - rect.top + "px";
        cursorDot.style.left = e.clientX + "px";
        cursorDot.style.top = e.clientY + "px";
      });
      on(el, "mouseenter", () => cursorDot.classList.add("active"));
      on(el, "mouseleave", () => cursorDot.classList.remove("active"));
    };

    // push away from the cursor
    const initReverseMagnet = (el: HTMLElement) => {
      el.classList.add("reverse-magnet-card");
      const strength = 22;
      on(el, "mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        el.style.transform = `translate(${-dx * strength}px, ${-dy * strength}px)`;
      });
      on(el, "mouseleave", () => (el.style.transform = ""));
      cleanups.push(() => {
        el.style.transform = "";
        el.classList.remove("reverse-magnet-card");
      });
    };

    document
      .querySelectorAll<HTMLElement>(
        ".project-full-visual .proj-browser-screen",
      )
      .forEach(initFlashlight);
    document
      .querySelectorAll<HTMLElement>(".project-full-visual")
      .forEach(initReverseMagnet);

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
