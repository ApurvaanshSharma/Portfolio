"use client";

import { useEffect, useRef } from "react";
import { useFinePointer, useReducedMotionPref } from "@/lib/hooks";

/** Leans its child a few pixels toward the cursor, then settles back. Mouse and trackpad only. */
export function Magnetic({ children, pull = 10 }: { children: React.ReactNode; pull?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduced) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.transform = `translate(${(dx * pull).toFixed(1)}px, ${(dy * pull * 0.6).toFixed(1)}px)`;
    };
    const leave = () => {
      el.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.style.transform = "";
    };
  }, [fine, reduced, pull]);

  return (
    <span ref={ref} className="inline-block transition-transform duration-500 ease-probe">
      {children}
    </span>
  );
}
