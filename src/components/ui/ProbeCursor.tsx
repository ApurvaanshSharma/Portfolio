"use client";

import { useEffect, useRef } from "react";
import { useFinePointer, useReducedMotionPref } from "@/lib/hooks";

const INTERACTIVE = "a, button, [role='button'], summary, label, select, [data-probe]";

/**
 * The probe: a small crosshair ring that replaces the cursor on mouse/trackpad devices.
 * It widens over anything you can act on and shows a short label if one is set
 * with data-probe="label".
 */
export function ProbeCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine) return;
    const root = document.documentElement;
    root.classList.add("probe-on");

    const el = ring.current!;
    const lab = label.current!;
    let x = -100,
      y = -100,
      tx = -100,
      ty = -100,
      raf = 0,
      shown = false;

    const loop = () => {
      const k = reduced ? 1 : 0.28;
      x += (tx - x) * k;
      y += (ty - y) * k;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) raf = requestAnimationFrame(loop);
      else raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        x = tx;
        y = ty;
        el.style.opacity = "1";
        shown = true;
      }
      if (!raf) raf = requestAnimationFrame(loop);

      const target = (e.target as Element | null)?.closest?.(INTERACTIVE) as HTMLElement | null;
      const overText = (e.target as Element | null)?.closest?.("input, textarea");
      el.dataset.state = overText ? "text" : target ? "active" : "idle";
      const text = target?.dataset.probe ?? "";
      if (lab.textContent !== text) lab.textContent = text;
    };
    const onLeave = () => {
      el.style.opacity = "0";
      shown = false;
    };
    const onDown = () => (el.dataset.down = "1");
    const onUp = () => delete el.dataset.down;

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      root.classList.remove("probe-on");
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [fine, reduced]);

  if (!fine) return null;

  return (
    <div
      ref={ring}
      aria-hidden="true"
      data-state="idle"
      className="group pointer-events-none fixed left-0 top-0 z-[150] opacity-0 transition-opacity duration-200"
    >
      <div
        className="absolute -left-4 -top-4 size-8 rounded-full border border-bone/70 transition-[transform,border-color,background-color] duration-300 ease-[var(--ease-probe)]
          group-data-[state=active]:scale-[1.6] group-data-[state=active]:border-lime group-data-[state=active]:bg-lime/10
          group-data-[state=text]:scale-50 group-data-[state=text]:opacity-0
          group-data-[down]:scale-90"
      >
        <span className="absolute left-1/2 top-[-5px] h-[5px] w-px -translate-x-1/2 bg-bone/70" />
        <span className="absolute bottom-[-5px] left-1/2 h-[5px] w-px -translate-x-1/2 bg-bone/70" />
        <span className="absolute left-[-5px] top-1/2 h-px w-[5px] -translate-y-1/2 bg-bone/70" />
        <span className="absolute right-[-5px] top-1/2 h-px w-[5px] -translate-y-1/2 bg-bone/70" />
      </div>
      <div className="absolute -left-[2px] -top-[2px] size-1 rounded-full bg-lime" />
      <span
        ref={label}
        className="absolute left-7 top-5 whitespace-nowrap font-mono text-[0.7rem] text-lime empty:hidden"
      />
    </div>
  );
}
