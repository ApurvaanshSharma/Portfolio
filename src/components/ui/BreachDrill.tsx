"use client";

import { useEffect, useState } from "react";
import { useReducedMotionPref } from "@/lib/hooks";

/** Illustrative segment names, as in the blast radius sketch. */
const SEGMENTS = ["students", "staff", "labs", "core services", "research", "guest wifi", "web tier", "app tier", "data tier"];
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

/** Start the drill from anywhere: the shell's `breach` and `rm` commands use this. */
export const startBreachDrill = () => window.dispatchEvent(new CustomEvent("as:breach"));

/**
 * A hidden drill: the page splits into nine network segments, one is
 * compromised, and the breach stops at its edges. Triggered from the shell
 * (`breach`, `rm -rf /`) or the Konami code.
 */
export function BreachDrill() {
  const [run, setRun] = useState<{ id: number; origin: number } | null>(null);
  const [live, setLive] = useState(false);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    // Never the centre segment: the message sits on top of it.
    const start = () => setRun({ id: Date.now(), origin: [0, 1, 2, 3, 5, 6, 7, 8][Math.floor(Math.random() * 8)] });
    let step = 0;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable]")) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      step = k === KONAMI[step] ? step + 1 : k === KONAMI[0] ? 1 : 0;
      if (step === KONAMI.length) {
        step = 0;
        start();
      }
    };
    window.addEventListener("as:breach", start);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("as:breach", start);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!run) return;
    const root = document.documentElement;
    const raf = requestAnimationFrame(() => setLive(true));
    if (!reduced) {
      root.classList.add("drill-shake");
    }
    const unshake = window.setTimeout(() => root.classList.remove("drill-shake"), 450);
    const done = window.setTimeout(() => close(), 6500);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    function close() {
      setLive(false);
      setRun(null);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(unshake);
      window.clearTimeout(done);
      window.removeEventListener("keydown", onKey);
      root.classList.remove("drill-shake");
    };
  }, [run, reduced]);

  if (!run) return null;
  const ox = run.origin % 3,
    oy = Math.floor(run.origin / 3);

  return (
    <div
      key={run.id}
      className={`drill fixed inset-0 z-[90] grid grid-cols-3 grid-rows-3 gap-2 bg-void/80 p-2 backdrop-blur-sm sm:gap-3 sm:p-3 ${live ? "is-live" : ""}`}
      onClick={() => setRun(null)}
    >
      {SEGMENTS.map((name, i) => {
        const d = Math.max(Math.abs((i % 3) - ox), Math.abs(Math.floor(i / 3) - oy));
        const origin = i === run.origin;
        return (
          <div
            key={name}
            className={`drill-cell relative flex flex-col justify-end rounded-lg p-3 font-mono text-xs sm:p-4 ${origin ? "is-origin" : ""}`}
            style={{ "--d": d } as React.CSSProperties}
          >
            <span className="text-steel">{name}</span>
            <span className={`drill-tag mt-1 ${origin ? "text-violet" : "text-lime"}`}>
              {origin ? "compromised" : "blocked at the edge"}
            </span>
          </div>
        );
      })}

      <div
        role="status"
        className="pointer-events-none absolute inset-0 flex items-center justify-center p-6"
      >
        <div className="pointer-events-auto max-w-xl rounded-2xl border border-hair-2 bg-void/95 p-6 shadow-2xl sm:p-8" onClick={(e) => e.stopPropagation()}>
          <p className="w-wide text-3xl font-black leading-none tracking-[-0.03em] sm:text-5xl">Breach contained.</p>
          <p className="mt-4 text-bone/80">
            The {SEGMENTS[run.origin]} segment was compromised, and the breach stopped at its edge. Nothing on
            this page was deleted. This is what the segmented design from the Cisco internship is for.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#blast-radius"
              onClick={() => setRun(null)}
              className="inline-flex items-center rounded-full bg-lime px-4 py-2 text-sm font-semibold text-void transition-transform duration-300 ease-probe hover:-translate-y-0.5 active:scale-[0.98]"
            >
              See the design
            </a>
            <button
              type="button"
              onClick={() => setRun(null)}
              className="rounded-full border border-hair-2 px-4 py-2 text-sm transition-colors duration-300 hover:border-bone active:scale-[0.98]"
            >
              Close
            </button>
            <span className="text-xs text-steel">or press Esc</span>
          </div>
        </div>
      </div>
    </div>
  );
}
