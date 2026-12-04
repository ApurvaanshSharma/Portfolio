"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { useReducedMotionPref } from "@/lib/hooks";

/** Each line breaks where the thought breaks. `*` marks the accent word. */
const LINES = ["Agents act.", "Attackers probe.", "Breaches spread.", "I build the *checkpoints", "in between."];

const PROOF = [
  { line: "Agents act.", name: "AgentShield-X", href: "#agentshield-x" },
  { line: "Attackers probe.", name: "HoneyShield", href: "#honeyshield" },
  { line: "Breaches spread.", name: "Blast radius architecture", href: "#blast-radius" },
];

/**
 * The tagline, set large. Words start muted and light up one at a time, in
 * reading order, as they cross a line 60% of the way down the screen.
 */
export function Tagline() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    let raf = 0;
    let listening = false;

    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.6;
      for (const w of words) w.toggleAttribute("data-lit", w.getBoundingClientRect().top < line);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // Only listen while the section is near the screen.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !listening) {
          listening = true;
          window.addEventListener("scroll", onScroll, { passive: true });
        } else if (!e.isIntersecting && listening) {
          listening = false;
          window.removeEventListener("scroll", onScroll);
        }
        update();
      },
      { rootMargin: "25% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section
      ref={root}
      aria-label="What I build"
      className="tagline relative pb-24 pt-8 sm:pb-36 sm:pt-16"
      data-static={reduced ? "" : undefined}
    >
      <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
        <p className="sr-only">{LINES.join(" ").replace("*", "")}</p>
        <p
          aria-hidden="true"
          className="w-semi text-[clamp(2.1rem,8.4vw,8.75rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
        >
          {LINES.map((line, i) => (
            <span key={line} className={`block ${i >= 3 ? "sm:pl-[1.2em]" : ""}`}>
              {line.split(" ").map((word, j) => (
                <span key={j}>
                  <span data-word="" className={word.startsWith("*") ? "is-accent" : undefined}>
                    {word.replace("*", "")}
                  </span>{" "}
                </span>
              ))}
            </span>
          ))}
        </p>

        <ul className="mt-16 grid gap-6 border-t border-hair pt-6 sm:mt-24 sm:grid-cols-3">
          {PROOF.map((p) => (
            <li key={p.href}>
              <a href={p.href} className="group block">
                <span className="block text-sm text-steel">{p.line}</span>
                <span className="mt-1 flex items-center gap-2 text-lg font-semibold transition-colors duration-300 group-hover:text-lime">
                  {p.name}
                  <ArrowDownRight
                    className="size-4 text-steel transition-transform duration-500 ease-probe group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-lime"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
