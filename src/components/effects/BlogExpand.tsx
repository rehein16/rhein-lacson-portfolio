"use client";

import { useEffect } from "react";

/** Blog page: "Read More ↓" / "Collapse ↑" toggles each post body. */
export default function BlogExpand() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    document
      .querySelectorAll<HTMLButtonElement>(".blog-read-btn")
      .forEach((btn) => {
        const onClick = () => {
          const body = btn
            .closest(".blog-post")
            ?.querySelector<HTMLElement>(".blog-post-body");
          if (!body) return;
          const open = body.style.display === "block";
          body.style.display = open ? "none" : "block";
          btn.textContent = open ? "Read More ↓" : "Collapse ↑";
        };
        btn.addEventListener("click", onClick);
        cleanups.push(() => btn.removeEventListener("click", onClick));
      });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
