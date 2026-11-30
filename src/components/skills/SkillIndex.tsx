"use client";

import { useMemo, useState } from "react";
import { refLabels, skillGroups, skills, type Ref, type SkillGroup } from "@/content/profile";

type Filter = { type: "all" } | { type: "group"; id: SkillGroup } | { type: "ref"; id: Ref };

const usedIn: Ref[] = ["agentshield-x", "honeyshield", "blast-radius"];

/**
 * An index in the back-of-the-book sense: every skill from the résumé,
 * alphabetised, with page references pointing to where it was used.
 */
export function SkillIndex() {
  const [filter, setFilter] = useState<Filter>({ type: "all" });

  const letters = useMemo(() => {
    const sorted = [...skills].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
    const map = new Map<string, typeof skills>();
    for (const s of sorted) {
      const L = s.term[0].toUpperCase();
      map.set(L, [...(map.get(L) ?? []), s]);
    }
    return [...map.entries()];
  }, []);

  const matches = (s: (typeof skills)[number]) =>
    filter.type === "all" ||
    (filter.type === "group" && s.group === filter.id) ||
    (filter.type === "ref" && s.refs.includes(filter.id));

  const count = skills.filter(matches).length;
  const isOn = (f: Filter) =>
    f.type === filter.type && (f.type === "all" || ("id" in f && "id" in filter && f.id === filter.id));

  const chip = (key: string, f: Filter, label: React.ReactNode) => (
    <button
      key={key}
      type="button"
      aria-pressed={isOn(f)}
      onClick={() => setFilter(isOn(f) && f.type !== "all" ? { type: "all" } : f)}
      className="rounded-full border border-hair-2 px-3.5 py-1.5 text-[0.875rem] text-steel transition-colors hover:border-bone/60 hover:text-bone aria-pressed:border-lime aria-pressed:bg-lime aria-pressed:text-void"
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="grid gap-6 border-y border-hair py-6 md:grid-cols-12">
        <div className="md:col-span-8">
          <p id="skills-by-kind" className="mb-3 text-sm text-steel">
            By kind
          </p>
          <div role="group" aria-labelledby="skills-by-kind" className="flex flex-wrap gap-2">
            {chip("all", { type: "all" }, "Everything")}
            {skillGroups.map((g) => chip(g.id, { type: "group", id: g.id }, g.label))}
          </div>
        </div>
        <div className="md:col-span-4">
          <p id="skills-by-work" className="mb-3 text-sm text-steel">
            Used in
          </p>
          <div role="group" aria-labelledby="skills-by-work" className="flex flex-wrap gap-2">
            {usedIn.map((r) => chip(r, { type: "ref", id: r }, refLabels[r].label))}
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm text-steel" aria-live="polite">
        {count} of {skills.length} entries highlighted
      </p>

      <div className="mt-10 gap-x-12 [column-fill:balance] sm:columns-2 lg:columns-3">
        {letters.map(([L, entries]) => (
          <div key={L} className="mb-8 break-inside-avoid">
            <p
              aria-hidden="true"
              className="w-wide mb-2 text-[2.25rem] font-black leading-none text-transparent [-webkit-text-stroke:1px_var(--color-steel)]"
            >
              {L}
            </p>
            <ul>
              {entries.map((s) => {
                const on = matches(s);
                return (
                  <li
                    key={s.term}
                    className={`flex items-baseline gap-2 border-b border-hair/70 py-2 transition-opacity duration-300 ${
                      on ? "opacity-100" : "opacity-25"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className={on && filter.type !== "all" ? "text-lime" : "text-bone"}>{s.term}</span>
                      {s.qualifier && <span className="text-steel">, {s.qualifier}</span>}
                    </span>
                    {s.refs.length > 0 && (
                      <>
                        <span aria-hidden="true" className="min-w-4 flex-1 translate-y-[-0.25em] border-b border-dotted border-hair-2" />
                        <span className="max-w-[58%] text-right text-[0.8125rem] leading-snug text-steel">
                          {s.refs.map((r, k) => (
                            <span key={r}>
                              {k > 0 && ", "}
                              <a
                                href={refLabels[r].href}
                                tabIndex={on ? 0 : -1}
                                className="hover:text-lime hover:underline"
                              >
                                {refLabels[r].label}
                              </a>
                            </span>
                          ))}
                        </span>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-6 max-w-[62ch] text-sm text-steel">
        Entries without a reference are on the résumé but not tied to a specific piece of work shown here. AWS work
        was at design level.
      </p>
    </div>
  );
}
