"use client";

import { useRef } from "react";
import { useOnScreen, useReducedMotionPref } from "@/lib/hooks";
import { mulberry32 } from "@/components/hero/probe";

const W = 600;
const H = 320;
const COMB_X0 = 236;
const COMB_X1 = 364;
const FEATURES = 14;
const LANE = { host: 78, honeypot: 242 };

type Dot = { y0: number; yc: number; lane: keyof typeof LANE; begin: number };

const rand = mulberry32(591);
const DOTS: Dot[] = Array.from({ length: 14 }, (_, i) => ({
  y0: 30 + rand() * (H - 60),
  yc: 120 + rand() * 80,
  lane: i % 3 === 1 ? "honeypot" : "host",
  begin: i * 0.42,
}));

const path = (d: Dot) => {
  const y1 = LANE[d.lane];
  return `M -10 ${d.y0.toFixed(1)} C 120 ${d.y0.toFixed(1)}, 140 ${d.yc.toFixed(1)}, ${COMB_X0 - 8} ${d.yc.toFixed(1)} L ${COMB_X1 + 8} ${d.yc.toFixed(1)} C 470 ${d.yc.toFixed(1)}, 470 ${y1}, ${W + 10} ${y1}`;
};

const DUR = 5.9;

/**
 * Illustrates HoneyShield: sessions arrive, are measured on 14 features,
 * and leave sorted as real hosts (lime) or honeypots (violet).
 */
export function FeatureComb() {
  const ref = useRef<HTMLElement>(null);
  const visible = useOnScreen(ref, "-10% 0px");
  const reduced = useReducedMotionPref();
  const animate = visible && !reduced;

  return (
    <figure ref={ref} className="relative border border-hair bg-void-2/70 p-5 sm:p-7">
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" aria-hidden="true">
          {/* lanes */}
          <line x1={470} y1={LANE.host} x2={W} y2={LANE.host} stroke="rgb(203 255 63 / 0.35)" strokeDasharray="2 4" />
          <line x1={470} y1={LANE.honeypot} x2={W} y2={LANE.honeypot} stroke="rgb(156 140 255 / 0.4)" strokeDasharray="2 4" />

          {/* the 14 features */}
          {Array.from({ length: FEATURES }, (_, k) => {
            const x = COMB_X0 + ((COMB_X1 - COMB_X0) / (FEATURES - 1)) * k;
            return <line key={k} x1={x} y1={96} x2={x} y2={224} stroke="rgb(231 229 222 / 0.22)" strokeWidth={1} />;
          })}
          <rect x={COMB_X0 - 10} y={96} width={COMB_X1 - COMB_X0 + 20} height={128} fill="none" stroke="rgb(231 229 222 / 0.12)" />

          {/* faint routes */}
          {DOTS.map((d, k) => (
            <path key={k} d={path(d)} fill="none" stroke="rgb(231 229 222 / 0.05)" />
          ))}

          {/* sessions */}
          {animate
            ? DOTS.map((d, k) => {
                const end = d.lane === "host" ? "#cbff3f" : "#9c8cff";
                return (
                  <circle key={k} r={3.2} fill="#e7e5de" opacity={0}>
                    <animateMotion dur={`${DUR}s`} begin={`${d.begin}s`} repeatCount="indefinite" path={path(d)} />
                    <animate
                      attributeName="fill"
                      dur={`${DUR}s`}
                      begin={`${d.begin}s`}
                      repeatCount="indefinite"
                      values={`#e7e5de;#e7e5de;${end};${end}`}
                      keyTimes="0;0.52;0.6;1"
                    />
                    <animate
                      attributeName="opacity"
                      dur={`${DUR}s`}
                      begin={`${d.begin}s`}
                      repeatCount="indefinite"
                      values="0;1;1;0"
                      keyTimes="0;0.06;0.94;1"
                    />
                  </circle>
                );
              })
            : DOTS.slice(0, 8).map((d, k) => (
                <circle
                  key={k}
                  cx={500 + k * 12}
                  cy={LANE[d.lane]}
                  r={3.2}
                  fill={d.lane === "host" ? "#cbff3f" : "#9c8cff"}
                />
              ))}
        </svg>

        {/* Labels in HTML so they stay legible on small screens */}
        <span className="absolute left-0 top-0 text-[0.8125rem] text-steel">sessions in</span>
        <span className="absolute left-1/2 top-[22%] -translate-x-1/2 -translate-y-full whitespace-nowrap pb-1 text-[0.8125rem] text-bone">
          14 features
        </span>
        <span className="absolute right-0 top-[24.4%] -translate-y-[130%] text-[0.8125rem] text-lime">real host</span>
        <span className="absolute right-0 top-[75.6%] translate-y-[30%] text-[0.8125rem] text-violet">honeypot</span>
      </div>
      <figcaption className="mt-5 text-[0.8125rem] text-steel">
        Sessions measured on fourteen network-flow and behavioral features, then sorted. A sketch of the idea, not
        real data.
      </figcaption>
    </figure>
  );
}
