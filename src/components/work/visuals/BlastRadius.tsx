"use client";

import { useState } from "react";

type Mode = "segmented" | "flat";

// A deliberately simplified estate, used to show the principle only.
const ZONES = [
  { name: "Campus", segments: ["students", "staff", "labs"] },
  { name: "Datacenter", segments: ["core services", "research"] },
  { name: "Cloud VPC", segments: ["web tier", "app tier", "data tier"] },
];

const ALL = ZONES.flatMap((z, zi) => z.segments.map((s, si) => ({ id: `${zi}-${si}`, zone: zi, label: s })));

/**
 * Interactive sketch of blast radius. Pick a segment to compromise it:
 * with segmentation the breach stops at its boundary; on a flat network it spreads.
 */
export function BlastRadius() {
  const [mode, setMode] = useState<Mode>("segmented");
  const [origin, setOrigin] = useState<string | null>(null);
  const [run, setRun] = useState(0);

  const originIdx = origin ? ALL.findIndex((s) => s.id === origin) : -1;
  const reached = origin ? (mode === "flat" ? ALL.length : 1) : 0;

  const breach = (id: string) => {
    setOrigin(id);
    setRun((r) => r + 1);
  };

  return (
    <figure className="border border-hair bg-void-2/70 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="radiogroup" aria-label="Network design" className="inline-flex rounded-full border border-hair-2 p-1 text-sm">
          {(["segmented", "flat"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => {
                setMode(m);
                setRun((r) => r + 1);
              }}
              className="rounded-full px-4 py-1.5 capitalize text-steel transition-colors aria-checked:bg-bone aria-checked:text-void"
            >
              {m === "segmented" ? "Segmented" : "Flat network"}
            </button>
          ))}
        </div>
        <p className="text-sm text-steel" aria-live="polite">
          {origin ? (
            <>
              <span className={mode === "flat" ? "text-violet" : "text-lime"}>
                {reached} of {ALL.length}
              </span>{" "}
              segments reached
            </>
          ) : (
            "Pick a segment to compromise it."
          )}
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-[3fr_2fr_3fr]">
        {ZONES.map((z, zi) => (
          <div key={z.name} className="border border-dashed border-hair-2 p-3">
            <p className="mb-3 text-[0.8125rem] text-steel">{z.name}</p>
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${z.segments.length}, minmax(0, 1fr))` }}>
              {z.segments.map((s, si) => {
                const id = `${zi}-${si}`;
                const idx = ALL.findIndex((a) => a.id === id);
                const isOrigin = id === origin;
                const hit = origin && (isOrigin || mode === "flat");
                const held = origin && mode === "segmented" && !isOrigin;
                const dist = originIdx >= 0 ? Math.abs(idx - originIdx) : 0;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isOrigin}
                    aria-label={`Compromise ${s} in ${z.name}`}
                    data-probe="breach"
                    onClick={() => breach(id)}
                    className={`relative flex min-h-20 items-end overflow-hidden border p-2 text-left text-[0.8125rem] leading-tight transition-[border-color,color] duration-500 sm:min-h-24 ${
                      hit
                        ? "border-violet text-bone"
                        : held
                          ? "border-lime/60 text-bone/80"
                          : "border-hair-2 text-steel hover:border-bone/50 hover:text-bone"
                    }`}
                    style={{ transitionDelay: hit && !isOrigin ? `${dist * 140}ms` : "0ms" }}
                  >
                    {hit && (
                      <span
                        key={run}
                        aria-hidden="true"
                        className="breach absolute inset-0 bg-violet/25"
                        style={{ animationDelay: isOrigin ? "0ms" : `${dist * 140}ms` }}
                      />
                    )}
                    <span className="relative">{s}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-5 text-[0.8125rem] text-steel">
        A simplified sketch of the principle behind the design, not the design itself. Segment names are
        illustrative.
      </figcaption>
    </figure>
  );
}
