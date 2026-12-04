"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { nav, profile } from "@/content/profile";
import { useReducedMotionPref } from "@/lib/hooks";

/**
 * A compact bar that floats off the top edge, centred and sized to its
 * content. A lime pill slides to whichever section is being read.
 */
export function Header() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotionPref();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  // Scroll-spy: the section crossing the upper third of the viewport is "active".
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (e.isIntersecting) setActive(id);
          else setActive((a) => (a === id ? "" : a));
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const hero = document.getElementById("top");
    const heroIo = hero
      ? new IntersectionObserver(([e]) => e.isIntersecting && setActive(""), { rootMargin: "-35% 0px -60% 0px" })
      : null;
    if (hero) heroIo?.observe(hero);

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      heroIo?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Mobile menu: lock scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => firstLink.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const btn = menuBtn.current;
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion={reduced ? "always" : "never"}>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
        <div
          className={`pointer-events-auto relative z-10 flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-[background-color,border-color] duration-500 ease-probe ${
            open ? "border-hair-2 bg-void" : scrolled ? "border-hair-2 bg-void/70" : "border-hair bg-void/40"
          }`}
        >
          <a
            href="#top"
            className="rounded-full px-3 py-2 transition-colors duration-300 hover:text-lime"
            aria-label="Apurvaansh Sharma, back to the top"
            onClick={() => setOpen(false)}
          >
            <span className="w-wide block text-sm font-black leading-5 tracking-tight">AS</span>
          </a>

          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center">
              {nav.map((n) => {
                const on = active === n.id;
                return (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      aria-current={on ? "true" : undefined}
                      className={`relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                        on ? "text-void" : "text-steel hover:text-bone"
                      }`}
                    >
                      {on && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-lime"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative">{n.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <a
            href={profile.resume}
            target="_blank"
            rel="noopener"
            className="ml-1 hidden rounded-full border border-hair-2 px-3.5 py-2 text-sm font-semibold transition-colors duration-300 hover:border-lime hover:text-lime active:scale-[0.98] md:block"
          >
            Résumé
          </a>

          <button
            ref={menuBtn}
            type="button"
            className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300 hover:bg-hair md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
            <span className="burger" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>

        <div
          id="mobile-menu"
          inert={!open}
          data-open={open ? "" : undefined}
          className={`fixed inset-0 z-0 overflow-y-auto bg-void/90 px-[var(--gutter)] pb-10 pt-24 backdrop-blur-2xl duration-500 ease-probe md:hidden ${
            // Visible at once when opening (so focus can land), hidden only after the fade when closing.
            open ? "pointer-events-auto visible opacity-100 transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]"
          }`}
        >
          <nav aria-label="Sections">
            <ul className="border-t border-hair">
              {nav.map((n, i) => (
                <li key={n.id} className="menu-item border-b border-hair" style={{ "--i": i } as React.CSSProperties}>
                  <a
                    ref={i === 0 ? firstLink : undefined}
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="w-wide flex items-baseline justify-between py-5 text-[clamp(1.75rem,8vw,2.75rem)] font-extrabold leading-none tracking-tight active:text-lime"
                  >
                    {n.label}
                    {active === n.id && <span className="size-2 rounded-full bg-lime" aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div
            className="menu-item mt-8 flex flex-wrap gap-x-6 gap-y-3 text-steel"
            style={{ "--i": nav.length } as React.CSSProperties}
          >
            <a href={profile.resume} target="_blank" rel="noopener" className="text-bone underline">
              Résumé (PDF)
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>
      </header>
    </MotionConfig>
  );
}
