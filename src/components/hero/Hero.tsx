"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { caseStudies, profile } from "@/content/profile";

/** HoneyShield's measured latency, so the decoy hunt's last line never drifts from the case study. */
const honeyshieldLatency = caseStudies
  .find((c) => c.slug === "honeyshield")
  ?.metrics.find((m) => /latency/i.test(m.label))
  ?.value.replace("~", "about ");
import { useFinePointer, useOnScreen, useReducedMotionPref } from "@/lib/hooks";
import { createProbe, type FieldApi, type Probe } from "./probe";
import { ProbeField } from "./ProbeField";
import { ReactiveName } from "./ReactiveName";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { Magnetic } from "@/components/ui/Magnetic";

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const probe = useRef<Probe>(createProbe());
  const visible = useOnScreen(hero);
  const reduced = useReducedMotionPref();
  const fine = useFinePointer();
  const field = useRef<FieldApi | null>(null);
  const [game, setGame] = useState({ found: 0, total: 0 });
  const onTotals = useCallback((found: number, total: number) => setGame({ found, total }), []);

  // Pointer → probe.
  useEffect(() => {
    const el = hero.current;
    if (!el) return;
    const p = probe.current;
    const set = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      p.x = e.clientX - r.left;
      p.y = e.clientY - r.top;
      p.mode = "pointer";
      p.touch = e.pointerType !== "mouse";
      p.target = 1;
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") p.target = 0;
    };
    // Decoy hunt: a click near a decoy flags it.
    const flag = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, input, label")) return;
      if (window.getSelection()?.toString()) return;
      const r = el.getBoundingClientRect();
      const res = field.current?.flagAt(e.clientX - r.left, e.clientY - r.top, p.touch ? 30 : 22);
      if (res?.hit === "new") setGame({ found: res.found, total: res.total });
    };
    el.addEventListener("pointermove", set, { passive: true });
    el.addEventListener("pointerdown", set, { passive: true });
    el.addEventListener("pointerleave", leave);
    el.addEventListener("click", flag);
    return () => {
      el.removeEventListener("pointermove", set);
      el.removeEventListener("pointerdown", set);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", flag);
    };
  }, []);

  // One orchestrated moment: after the boot sweep, the probe passes once across the name.
  useEffect(() => {
    if (reduced) return;
    const el = hero.current;
    if (!el) return;
    const p = probe.current;
    const booted = document.documentElement.classList.contains("booted");
    const delay = booted ? 250 : 1150;
    let raf = 0;
    const timer = window.setTimeout(() => {
      if (p.mode === "pointer") return;
      const h1 = el.querySelector("h1")!.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const y0 = h1.top - r.top + h1.height * 0.3;
      const y1 = h1.top - r.top + h1.height * 0.75;
      const x0 = h1.left - r.left - 80;
      const x1 = h1.right - r.left + 80;
      const start = performance.now();
      const D = 2100;
      p.mode = "auto";
      p.target = 1;
      const step = (now: number) => {
        if (p.mode !== "auto") return;
        const t = Math.min(1, (now - start) / D);
        const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        p.x = x0 + (x1 - x0) * e;
        p.y = y0 + (y1 - y0) * e;
        if (t > 0.82) p.target = 0;
        if (t < 1) raf = requestAnimationFrame(step);
        else p.mode = "idle";
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section
      id="top"
      ref={hero}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header-h)]"
    >
      <ProbeField probe={probe} active={visible} reduced={reduced} apiRef={field} onTotals={onTotals} />

      <div className="pointer-events-none relative mx-auto flex w-full max-w-[110rem] flex-1 flex-col justify-end px-[var(--gutter)] pb-8 sm:pb-10">
        <div className="pointer-events-auto mb-6 flex w-fit flex-col gap-1.5 self-end text-right text-[0.8125rem] sm:mb-auto sm:mt-10">
          {profile.status.map((s, i) => (
            <p key={s.label} className="flex items-center justify-end gap-2.5 text-steel">
              {i === 0 && <span className="pulse-dot size-1.5 rounded-full bg-lime text-lime" aria-hidden="true" />}
              <span className="text-bone">{s.label}</span> {s.value}
            </p>
          ))}
        </div>

        <ReactiveName probe={probe} heroRef={hero} active={visible} reduced={reduced} />

        <div className="mt-10 grid gap-8 border-t border-hair pt-7 md:grid-cols-12 md:gap-6">
          <p className="pointer-events-auto max-w-[34ch] text-[clamp(1.25rem,2.1vw,1.75rem)] leading-[1.3] tracking-[-0.01em] md:col-span-6">
            {profile.intro}
          </p>
          <div className="pointer-events-auto flex flex-col gap-6 md:col-span-5 md:col-start-8">
            <p className="max-w-[46ch] text-steel">{profile.focus}</p>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 font-semibold text-void transition-[transform,background-color] duration-300 ease-probe hover:bg-[#d8ff6a] active:scale-[0.98]"
                >
                  See the work
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-hair-2 px-5 py-2.5 transition-[transform,border-color] duration-300 ease-probe hover:border-bone active:scale-[0.98]"
                >
                  Résumé, PDF
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between gap-6 text-[0.8125rem] text-steel">
          <p className="max-w-[40ch]">
            {fine ? "Move your cursor to probe the network." : "Tap anywhere to probe the network."}{" "}
            <span aria-live="polite">
              {game.total > 0 && game.found === game.total ? (
                <span className="text-lime">
                  All {game.total} decoys flagged.{honeyshieldLatency && ` HoneyShield makes that call in ${honeyshieldLatency}.`}
                </span>
              ) : game.found > 0 ? (
                <span className="text-violet">
                  {game.found} of {game.total} decoys flagged. Keep probing.
                </span>
              ) : (
                <span className="text-violet">
                  Violet nodes are decoys. {fine ? "Click" : "Tap"} one to flag it.
                </span>
              )}
            </span>
            <span className="pointer-events-auto mt-1.5 block">
              <MotionToggle variant="hint" />
            </span>
          </p>
          <a href="#about" className="pointer-events-auto flex items-center gap-3 hover:text-bone">
            <span className="hidden sm:inline">Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-hair" aria-hidden="true">
              <span className="scroll-cue absolute inset-0 bg-lime" />
            </span>
            <span className="sr-only">to the About section</span>
          </a>
        </div>
      </div>
    </section>
  );
}
