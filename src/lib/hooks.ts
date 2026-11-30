"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

function subscribeMedia(query: string) {
  return (cb: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", cb);
    return () => mql.removeEventListener("change", cb);
  };
}

/** Reactive matchMedia; returns `fallback` during SSR. */
export function useMediaQuery(query: string, fallback = false) {
  const subscribe = useMemo(() => subscribeMedia(query), [query]);
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}

/* ---------------- Motion preference: OS setting, with an opt-in override ---------------- */

const MOTION_KEY = "as-motion";
const motionListeners = new Set<() => void>();

function readOverride(): "full" | "reduced" | null {
  try {
    const v = localStorage.getItem(MOTION_KEY);
    return v === "full" || v === "reduced" ? v : null;
  } catch {
    return null;
  }
}

function subscribeMotion(cb: () => void) {
  motionListeners.add(cb);
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => {
    motionListeners.delete(cb);
    mql.removeEventListener("change", cb);
  };
}

const systemReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True when motion should be reduced: the system asks for it and the visitor hasn't opted in. */
export function useReducedMotionPref() {
  return useSyncExternalStore(
    subscribeMotion,
    () => {
      const o = readOverride();
      return o ? o === "reduced" : systemReduced();
    },
    () => false,
  );
}

/** Whether the system asks for reduced motion (to decide if the toggle is worth showing). */
export const useSystemReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

export function setMotionPreference(pref: "full" | "reduced" | null) {
  try {
    if (pref) localStorage.setItem(MOTION_KEY, pref);
    else localStorage.removeItem(MOTION_KEY);
  } catch {}
  document.documentElement.classList.toggle("motion-full", pref === "full");
  motionListeners.forEach((l) => l());
}

export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");

/** True while the element is (roughly) on screen. */
export function useOnScreen<T extends Element>(ref: React.RefObject<T | null>, rootMargin = "0px") {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return visible;
}

/** Current time in a time zone, ticking every 15s. Null until mounted (avoids hydration mismatch). */
export function useZonedTime(timeZone: string) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return time;
}
