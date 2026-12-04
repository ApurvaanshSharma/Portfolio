"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useReducedMotionPref } from "@/lib/hooks";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** The focus areas from the résumé, as two bands of type. */
const WIDE = ["AI agent security", "Threat detection", "Network defense"];
const TIGHT = ["Honeypots", "Zero Trust", "Runtime guards", "Detection engineering", "Digital forensics"];

function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="mx-[0.35em] inline-block size-[0.42em] shrink-0 text-lime" aria-hidden="true">
      <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M12 0v6M12 18v6M0 12h6M18 12h6" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}

/**
 * One band drifts on its own and speeds up, reverses and leans with the
 * visitor's scroll. Two copies of the content make the loop seamless.
 */
function Band({ items, speed, className }: { items: string[]; speed: number; className: string }) {
  const reduced = useReducedMotionPref();
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { margin: "200px 0px" });

  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(velocity, [-3000, 0, 3000], [-9, 0, 9]);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced || !inView) return;
    let move = direction.current * speed * (delta / 1000);
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    move += direction.current * move * b;
    base.set(wrap(-50, 0, base.get() + move));
  });

  const x = useTransform(base, (v) => `${v}%`);
  const copy = [...items, ...items];

  return (
    <div ref={box} className="overflow-hidden py-1">
      <motion.div style={{ x, skewX: reduced ? 0 : skew }} className={`flex w-max whitespace-nowrap will-change-transform ${className}`}>
        {[0, 1].map((n) => (
          <span key={n} className="flex items-center">
            {copy.map((t, i) => (
              <span key={i} className="flex items-center">
                {t}
                <Mark />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-label="Focus areas" className="relative overflow-hidden border-y border-hair py-6 sm:py-10">
      <p className="sr-only">Focus areas: {[...WIDE, ...TIGHT].join(", ")}.</p>
      <div aria-hidden="true" className="select-none">
        <Band
          items={WIDE}
          speed={-2.2}
          className="w-wide text-[clamp(3rem,10vw,9.5rem)] font-black leading-[0.95] tracking-[-0.045em]"
        />
        <Band
          items={TIGHT}
          speed={1.6}
          className="type-outline text-[clamp(3rem,10vw,9.5rem)] font-light leading-[1] tracking-[-0.01em] [font-variation-settings:'wdth'_62]"
        />
      </div>
    </section>
  );
}
