"use client";

import { setMotionPreference, useReducedMotionPref, useSystemReducedMotion } from "@/lib/hooks";

/**
 * The site follows the system's reduced-motion setting by default.
 * This lets a visitor opt in to (or back out of) the full animated version.
 */
export function MotionToggle({ variant = "footer" }: { variant?: "footer" | "hint" }) {
  const reduced = useReducedMotionPref();
  const system = useSystemReducedMotion();

  const toggle = () => {
    if (reduced) setMotionPreference("full");
    else setMotionPreference(system ? null : "reduced");
  };

  if (variant === "hint") {
    if (!system) return null;
    return (
      <button type="button" onClick={toggle} className="text-left underline decoration-hair-2 underline-offset-4 hover:text-lime">
        {reduced ? "Your system asks for less motion, so things are still. Turn motion on" : "Turn motion back off"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!reduced}
      className="inline-flex items-center gap-2 hover:text-bone"
    >
      <span
        aria-hidden="true"
        className={`relative h-3.5 w-6 rounded-full border transition-colors ${reduced ? "border-hair-2" : "border-lime"}`}
      >
        <span
          className={`absolute top-1/2 size-2 -translate-y-1/2 rounded-full transition-[left,background-color] ${
            reduced ? "left-0.5 bg-steel" : "left-[calc(100%-0.625rem)] bg-lime"
          }`}
        />
      </span>
      Motion {reduced ? "off" : "on"}
    </button>
  );
}
