"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/content/profile";

export function Header() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  // Scroll-spy: the section crossing the upper third of the viewport is "active".
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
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
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const btn = menuBtn.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        open
          ? "border-b border-hair bg-void"
          : scrolled
            ? "border-b border-hair bg-void/75 backdrop-blur-md"
            : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-[110rem] items-center justify-between px-[var(--gutter)]">
        <a
          href="#top"
          className="group flex items-baseline gap-3"
          aria-label="Apurvaansh Sharma, back to the top"
          onClick={() => setOpen(false)}
        >
          <span className="w-wide text-lg font-black tracking-tight transition-colors group-hover:text-lime">
            AS
          </span>
          <span className="hidden text-sm text-steel sm:inline">{profile.name}</span>
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className="relative py-2 text-steel transition-colors hover:text-bone aria-[current]:text-bone"
                >
                  {n.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px bg-lime transition-[width] duration-500 ease-probe ${
                      active === n.id ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener"
                className="rounded-full border border-hair-2 px-4 py-1.5 text-bone transition-colors hover:border-lime hover:text-lime"
              >
                Résumé
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={menuBtn}
          type="button"
          className="-mr-2 flex items-center gap-2 p-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-void px-[var(--gutter)] pb-10 pt-6 md:hidden"
      >
        <nav aria-label="Sections">
          <ul className="border-t border-hair">
            {nav.map((n, i) => (
              <li key={n.id} className="border-b border-hair">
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
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-steel">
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
  );
}
