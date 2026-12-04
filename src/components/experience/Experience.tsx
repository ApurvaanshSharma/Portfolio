import { recognition, timeline, type EntryKind } from "@/content/profile";
import { Section } from "@/components/ui/Section";

const KINDS: { kind: EntryKind; label: string }[] = [
  { kind: "internship", label: "Internship" },
  { kind: "research", label: "Research" },
  { kind: "project", label: "Project" },
  { kind: "certification", label: "Certification and coursework" },
  { kind: "education", label: "Education" },
];

function Marker({ kind }: { kind: EntryKind }) {
  const base = "inline-block shrink-0";
  switch (kind) {
    case "internship":
      return <span aria-hidden="true" className={`${base} size-2.5 bg-lime`} />;
    case "research":
      return <span aria-hidden="true" className={`${base} size-2.5 rounded-full bg-violet`} />;
    case "project":
      return <span aria-hidden="true" className={`${base} size-2.5 rounded-full border border-lime`} />;
    case "certification":
      return <span aria-hidden="true" className={`${base} size-2 rotate-45 border border-bone/70`} />;
    default:
      return <span aria-hidden="true" className={`${base} size-2.5 border border-steel`} />;
  }
}

export function Experience() {
  return (
    <Section
      id="experience"
      title="The record so far."
      deck="Internships, research, coursework and school, newest first. Nothing here is rounded up."
    >
      <ul aria-label="Legend" className="mb-12 flex flex-wrap gap-x-6 gap-y-2 text-[0.8125rem] text-steel">
        {KINDS.map((k) => (
          <li key={k.kind} className="flex items-center gap-2">
            <Marker kind={k.kind} />
            {k.label}
          </li>
        ))}
      </ul>

      <ol className="border-t border-hair">
        {timeline.map((group) => (
          <li key={group.year} data-reveal="" className="grid gap-4 border-b border-hair py-8 md:grid-cols-12 md:gap-6 md:py-10">
            <p
              className="w-wide text-[clamp(2.75rem,6vw,5.5rem)] font-black leading-[0.8] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_var(--color-steel)] md:sticky md:top-[calc(var(--header-h)+1.5rem)] md:col-span-3 md:self-start"
              aria-hidden="true"
            >
              {group.year}
            </p>
            <ol className="space-y-10 md:col-span-9" aria-label={group.year}>
              {group.entries.map((e) => (
                <li key={e.title} className={e.featured ? "border-l-2 border-violet pl-5 sm:pl-7" : ""}>
                  <div className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-8">
                    <p className="flex items-center gap-3 self-start pt-1.5 text-sm tabular-nums text-steel">
                      <Marker kind={e.kind} />
                      <span className="sr-only">{KINDS.find((k) => k.kind === e.kind)?.label}, </span>
                      {e.when}
                    </p>
                    <div>
                      {e.featured ? (
                        <>
                          <p className="text-sm text-violet">Paper presented, first author</p>
                          <h3 className="mt-2 max-w-[30ch] font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.1]">
                            {e.title}
                          </h3>
                        </>
                      ) : (
                        <h3 className="w-semi max-w-[44ch] text-[1.3rem] font-bold leading-snug tracking-[-0.01em]">
                          {e.href ? (
                            <a href={e.href} className="ink-link hover:text-lime">
                              {e.title}
                            </a>
                          ) : (
                            e.title
                          )}
                        </h3>
                      )}
                      {e.org && <p className="mt-1.5 max-w-[60ch] text-steel">{e.org}</p>}
                      {e.body && (
                        <ul className="mt-4 max-w-[64ch] space-y-2 text-bone/80">
                          {e.body.map((b) => (
                            <li key={b} className="relative pl-5 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2.5 before:bg-hair-2">
                              {b}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-2 sm:grid-cols-[14.25rem_1fr] md:ml-[25%] md:grid-cols-[11rem_1fr] md:gap-8 md:pl-2">
        <p className="text-sm text-steel">Also</p>
        <ul className="space-y-1">
          {recognition.map((r) => (
            <li key={r.title}>
              <span className="text-bone">{r.title}</span> <span className="text-steel">{r.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
