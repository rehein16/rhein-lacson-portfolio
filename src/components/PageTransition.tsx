"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

/* Only the page content fades: the sidebar stays put. */
const fade = (prop: "opacity" | "transition", value: string) => {
  const page = document.getElementById("page");
  if (page) page.style[prop] = value;
};

/**
 * Fades the page out before navigating (same feel as the original site).
 * Internal links are intercepted in the capture phase, then router.push() runs after the fade.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();

  // New page arrived → fade back in
  useEffect(() => {
    fade("opacity", "");
    fade("transition", "");
  }, [pathname]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let safety: ReturnType<typeof setTimeout> | undefined;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const a = (e.target as Element).closest?.(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!a) return;

      const href = a.getAttribute("href") || "";
      if (!href || href.startsWith("#")) return;
      if (/^(https?:|mailto:|tel:)/i.test(href)) return;
      if (a.hasAttribute("download") || /\.pdf$/i.test(href)) return;
      if (a.target === "_blank") return;

      // Same page (or same page + #hash): let the normal link behaviour handle it
      const url = new URL(a.href, window.location.href);
      if (url.pathname === window.location.pathname) return;

      e.preventDefault();
      fade("transition", "opacity 0.18s");
      fade("opacity", "0");
      timer = setTimeout(() => router.push(href), 200);
      // safety net: never leave the page invisible
      safety = setTimeout(() => {
        fade("opacity", "");
        fade("transition", "");
      }, 3000);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(timer);
      clearTimeout(safety);
    };
  }, [router]);

  return null;
}
