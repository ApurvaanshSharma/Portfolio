"use client";

import { useEffect, useRef } from "react";
import type { Probe } from "./probe";

type Axis = { wdth: number; wght: number };

/**
 * The name, set in Archivo's variable width axis. Each letter is re-measured by
 * the probe: the wide first name collapses to a thin skeleton under it, the
 * condensed surname swells to full width. Same font, opposite readings.
 */
const LINES: { text: string; rest: Axis; probed: Axis; className: string }[] = [
  {
    text: "Apurvaansh",
    rest: { wdth: 125, wght: 860 },
    probed: { wdth: 70, wght: 180 },
    className: "text-[clamp(2.5rem,11.6vw,12.5rem)] tracking-[-0.035em]",
  },
  {
    text: "Sharma",
    rest: { wdth: 62, wght: 160 },
    probed: { wdth: 125, wght: 880 },
    className: "text-[clamp(2.5rem,11.6vw,12.5rem)] tracking-[-0.02em] text-bone/90",
  },
];

export function ReactiveName({
  probe,
  heroRef,
  active,
  reduced,
}: {
  probe: React.RefObject<Probe>;
  heroRef: React.RefObject<HTMLElement | null>;
  active: boolean;
  reduced: boolean;
}) {
  const letters = useRef<HTMLSpanElement[]>([]);
  const centers = useRef<{ x: number; y: number; line: number }[]>([]);
  const amounts = useRef<number[]>([]);
  const fontSize = useRef(100);

  // Cache each letter's resting centre (hero-relative) so the measurement
  // doesn't chase the letters as they change width.
  useEffect(() => {
    const measure = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const h = hero.getBoundingClientRect();
      centers.current = letters.current.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - h.left + r.width / 2, y: r.top - h.top + r.height / 2, line: Number(el.dataset.line) };
      });
      fontSize.current = parseFloat(getComputedStyle(letters.current[0]).fontSize) || 100;
      if (amounts.current.length !== letters.current.length) amounts.current = letters.current.map(() => 0);
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (heroRef.current) ro.observe(heroRef.current);
    return () => ro.disconnect();
  }, [heroRef]);

  useEffect(() => {
    if (!active || reduced) return;
    let raf = 0;
    const loop = () => {
      const p = probe.current;
      const R = fontSize.current * 1.35;
      letters.current.forEach((el, i) => {
        const c = centers.current[i];
        if (!c) return;
        const dx = (c.x - p.x) / R;
        const dy = (c.y - p.y) / (R * 1.4);
        const target = Math.exp(-(dx * dx + dy * dy) * 2.2) * p.strength;
        const prev = amounts.current[i] ?? 0;
        const next = prev + (target - prev) * 0.14;
        if (Math.abs(next - prev) < 0.0005 && Math.abs(target - next) < 0.001) return;
        amounts.current[i] = next;
        const L = LINES[c.line];
        const wdth = L.rest.wdth + (L.probed.wdth - L.rest.wdth) * next;
        const wght = L.rest.wght + (L.probed.wght - L.rest.wght) * next;
        el.style.fontVariationSettings = `"wdth" ${wdth.toFixed(1)}, "wght" ${wght.toFixed(0)}`;
        el.style.color = next > 0.04 ? `color-mix(in oklab, var(--color-lime) ${Math.round(next * 100)}%, var(--color-bone))` : "";
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, probe]);

  let idx = 0;
  return (
    <h1 className="select-none font-sans leading-[0.86]">
      <span className="sr-only">Apurvaansh Sharma</span>
      {LINES.map((line, li) => (
        <span
          key={line.text}
          aria-hidden="true"
          className={`block whitespace-nowrap ${line.className} ${li === 1 ? "pl-[0.06em] sm:pl-[1.2em]" : ""}`}
        >
          {line.text.split("").map((ch, ci) => {
            const i = idx++;
            return (
              <span
                key={ci}
                data-line={li}
                ref={(el) => {
                  if (el) letters.current[i] = el;
                }}
                className="inline-block will-change-[font-variation-settings]"
                style={{ fontVariationSettings: `"wdth" ${line.rest.wdth}, "wght" ${line.rest.wght}` }}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
