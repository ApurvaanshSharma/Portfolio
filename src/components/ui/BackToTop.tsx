"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

const R = 21;
const C = 2 * Math.PI * R;

/** Appears once you're past the hero; the ring shows how far down the page you are. */
export function BackToTop() {
  const [shown, setShown] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setShown(window.scrollY > window.innerHeight * 0.8);
      if (ring.current) ring.current.style.strokeDashoffset = String(C * (1 - p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      className={`group fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-void/80 backdrop-blur transition-[opacity,translate] duration-500 ease-probe sm:bottom-8 sm:right-8 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r={R} fill="none" stroke="var(--color-hair-2)" strokeWidth="1" />
        <circle
          ref={ring}
          cx="24"
          cy="24"
          r={R}
          fill="none"
          stroke="var(--color-lime)"
          strokeWidth="1.5"
          strokeDasharray={C}
          strokeDashoffset={C}
        />
      </svg>
      <ArrowUp className="relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
    </a>
  );
}
