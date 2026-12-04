"use client";

import { useEffect } from "react";
import { useReducedMotionPref } from "@/lib/hooks";

/**
 * Reveals every [data-reveal] block once, as it enters the viewport.
 * Blocks are only hidden after this has run, so the page never depends on it,
 * and nothing is hidden when the visitor asks for less motion.
 */
export function RevealObserver() {
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const root = document.documentElement;
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const show = (el: HTMLElement) => el.setAttribute("data-in", "");

    if (reduced) {
      blocks.forEach(show);
      root.classList.remove("reveal-ready");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Reveal on entry, and also anything already scrolled past.
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            show(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    // Whatever is already on screen shows at once, so nothing flickers on load.
    const fold = window.innerHeight * 0.92;
    for (const el of blocks) {
      if (el.hasAttribute("data-in")) continue;
      if (el.getBoundingClientRect().top < fold) show(el);
      else io.observe(el);
    }
    root.classList.add("reveal-ready");
    return () => io.disconnect();
  }, [reduced]);

  return null;
}
