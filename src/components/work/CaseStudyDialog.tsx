"use client";

import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { profile, type CaseStudy } from "@/content/profile";

/** "Read the case study" button plus the full write-up in a native modal dialog. */
export function CaseStudyDialog({ study }: { study: CaseStudy }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${study.slug}-case-title`;

  return (
    <>
      <button
        type="button"
        data-probe="open"
        onClick={() => dialog.current?.showModal()}
        className="group inline-flex items-center gap-3 rounded-full border border-hair-2 py-2.5 pl-5 pr-2.5 text-[0.9375rem] transition-colors hover:border-lime"
      >
        Read the case study
        <span className="grid size-7 place-items-center rounded-full bg-bone text-void transition-colors group-hover:bg-lime">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-3xl translate-x-8 overflow-y-auto overscroll-contain border-l border-hair bg-void p-0 text-bone opacity-0 transition-[translate,opacity,display,overlay] transition-discrete duration-500 ease-probe open:translate-x-0 open:opacity-100 starting:open:translate-x-8 starting:open:opacity-0"
      >
        <div className="px-6 pb-16 pt-6 sm:px-12">
          <div className="sticky top-0 -mx-6 flex items-center justify-between border-b border-hair bg-void/90 px-6 py-4 backdrop-blur sm:-mx-12 sm:px-12">
            <p className="text-sm text-steel">{study.context}</p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="-mr-2 flex items-center gap-2 p-2 text-sm hover:text-lime"
              autoFocus
            >
              Close <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <h3 id={titleId} className="w-semi mt-10 text-[clamp(2.25rem,6vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
            {study.title}
          </h3>
          <p className="mt-3 font-serif text-2xl italic text-steel">{study.subtitle}</p>
          {study.date && <p className="mt-2 text-sm text-steel">{study.date}</p>}

          <p className="mt-10 max-w-[40ch] text-[1.35rem] leading-snug">{study.oneLiner}</p>

          <dl className="mt-12 space-y-10">
            <Block term="The problem">{study.problem}</Block>
            <Block term="The approach">{study.approach}</Block>
            <Block term="My part">{study.role}</Block>
            <Block term="In detail">
              <ul className="list-none space-y-3">
                {study.details.map((d) => (
                  <li key={d} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-lime">
                    {d}
                  </li>
                ))}
              </ul>
            </Block>
            <Block term="Results">
              <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
                {study.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="w-semi text-2xl font-bold tabular-nums text-lime">{m.value}</p>
                    <p className="mt-1 text-sm text-steel">{m.label}</p>
                  </div>
                ))}
              </div>
              {study.metricsNote && <p className="mt-5 text-sm text-steel">{study.metricsNote}</p>}
            </Block>
            <Block term="Built with">
              <p>{study.stack.join(", ")}</p>
            </Block>
            <Block term="Links">
              {study.links.length > 0 && (
                <ul className="flex flex-wrap gap-3">
                  {study.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-lime px-4 py-2 font-semibold text-void"
                      >
                        {l.label}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {study.linkNote && <p className={`text-steel ${study.links.length ? "mt-4" : ""}`}>{study.linkNote}</p>}
              {study.links.length === 0 && (
                <a href={`mailto:${profile.email}?subject=${encodeURIComponent(study.title)}`} className="mt-3 inline-block underline decoration-hair-2 underline-offset-4 hover:decoration-lime">
                  {profile.email}
                </a>
              )}
            </Block>
          </dl>
        </div>
      </dialog>
    </>
  );
}

function Block({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-hair pt-5 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <dt className="text-sm text-steel">{term}</dt>
      <dd className="max-w-[62ch] leading-relaxed text-bone/90">{children}</dd>
    </div>
  );
}
