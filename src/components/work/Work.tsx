import { ArrowUpRight } from "lucide-react";
import { archive, caseStudies, profile, type CaseStudy } from "@/content/profile";
import { Section } from "@/components/ui/Section";
import { CaseStudyDialog } from "./CaseStudyDialog";
import { InterceptPipeline } from "./visuals/InterceptPipeline";
import { FeatureComb } from "./visuals/FeatureComb";
import { BlastRadius } from "./visuals/BlastRadius";

const bySlug = (slug: CaseStudy["slug"]) => caseStudies.find((c) => c.slug === slug)!;

export function Work() {
  const asx = bySlug("agentshield-x");
  const hs = bySlug("honeyshield");
  const br = bySlug("blast-radius");

  return (
    <Section
      id="work"
      title="Things built to catch things."
      deck="Three pieces of work, each built around one question a system has to answer before it acts."
    >
      {/* ---------------------------------------------------------- AgentShield-X: featured, wide */}
      <article id="agentshield-x" aria-labelledby="agentshield-x-title" data-reveal="">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-[0.9375rem] text-steel">
          <p>
            <span className="text-bone">Will this tool call do harm?</span> {asx.context}, {asx.date}
          </p>
          <p>{asx.stack.join(", ")}</p>
        </div>
        <h3
          id="agentshield-x-title"
          className="w-wide mt-6 text-[clamp(2.2rem,9.2vw,10rem)] font-black leading-[0.85] tracking-[-0.045em]"
        >
          {asx.title}
        </h3>
        <p className="mt-4 max-w-[36ch] font-serif text-[clamp(1.4rem,2.2vw,1.9rem)] italic leading-tight text-steel">
          {asx.subtitle}
        </p>

        <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <p className="max-w-[26ch] text-[1.6rem] leading-[1.25] tracking-[-0.01em]">{asx.oneLiner}</p>
            <p className="mt-6 max-w-[52ch] text-bone/75">{asx.approach}</p>

            <dl className="mt-10 grid grid-cols-2 border-t border-hair">
              {asx.metrics.map((m, k) => (
                <div
                  key={m.label}
                  className={`border-b border-hair py-5 ${k % 2 === 0 ? "border-r pr-4" : "pl-5"}`}
                >
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <span className="w-semi block whitespace-nowrap text-[clamp(1.7rem,3vw,2.6rem)] font-bold leading-none tabular-nums tracking-[-0.02em]">
                      {m.value}
                    </span>
                    <span aria-hidden="true" className="mt-2 block text-sm text-steel">
                      {m.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-steel">{asx.metricsNote}</p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CaseStudyDialog study={asx} />
              <p className="text-sm text-steel">Repository not public</p>
            </div>
          </div>

          <div data-reveal="2" className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
            <InterceptPipeline />
          </div>
        </div>
      </article>

      {/* ---------------------------------------------------------- HoneyShield: mirrored, condensed */}
      <article id="honeyshield" aria-labelledby="honeyshield-title" data-reveal="" className="mt-36 sm:mt-48">
        <div className="grid gap-12 md:grid-cols-12 md:gap-6">
          <div className="order-2 md:sticky md:top-28 md:order-1 md:col-span-6 md:self-start">
            <FeatureComb />
          </div>

          <div className="order-1 md:order-2 md:col-span-5 md:col-start-8">
            <p className="text-[0.9375rem] text-steel">
              <span className="text-bone">Is this host real, or a trap?</span> {hs.context}, {hs.date}
            </p>
            <h3
              id="honeyshield-title"
              className="w-tight mt-5 text-[clamp(3.5rem,6.8vw,8.5rem)] font-black leading-[0.8] tracking-[-0.02em]"
            >
              {hs.title}
            </h3>
            <p className="mt-4 font-serif text-[1.6rem] italic leading-tight text-steel">{hs.subtitle}</p>
            <p className="mt-8 max-w-[34ch] text-[1.35rem] leading-snug">{hs.oneLiner}</p>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-hair py-5">
              {hs.metrics.slice(0, 3).map((m) => (
                <div key={m.label} className="flex flex-col">
                  <dt className="order-2 mt-1.5 text-[0.8125rem] leading-snug text-steel">{m.label}</dt>
                  <dd className="w-semi order-1 text-[clamp(1.4rem,2.4vw,2rem)] font-bold leading-none tabular-nums text-lime">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-steel">Built on a 4,000-sample labeled dataset with 14 engineered features.</p>

            <a
              href="#experience"
              className="mt-8 block border-l-2 border-violet py-1 pl-4 transition-colors hover:text-violet"
            >
              <span className="block text-sm text-steel">First-author paper</span>
              Presented at ICACSDF 2026, Paper ID 591
            </a>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CaseStudyDialog study={hs} />
              <a
                href={hs.links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-link inline-flex items-center gap-1 text-[0.9375rem] hover:text-lime"
              >
                Source on GitHub
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* ---------------------------------------------------------- Cisco internship: interactive, full width */}
      <article id="blast-radius" aria-labelledby="blast-radius-title" data-reveal="" className="mt-36 sm:mt-48">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="text-[0.9375rem] text-steel">
              <span className="text-bone">How far can one breach spread?</span> {br.context}, {br.date}
            </p>
            <h3
              id="blast-radius-title"
              className="w-semi mt-5 max-w-[16ch] text-[clamp(2.4rem,5.6vw,5.25rem)] font-extrabold leading-[0.92] tracking-[-0.035em]"
            >
              {br.title}
            </h3>
          </div>
          <p className="font-serif text-[1.5rem] italic leading-snug text-steel md:col-span-4">{br.oneLiner}</p>
        </div>

        <div className="mt-12">
          <BlastRadius />
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-6">
          <dl className="grid grid-cols-3 gap-4 md:col-span-4 md:grid-cols-1 md:gap-0 md:divide-y md:divide-hair md:border-y md:border-hair">
            {br.metrics.map((m) => (
              <div key={m.label} className="flex flex-col md:flex-row md:items-baseline md:gap-4 md:py-4">
                <dd className="w-semi text-[clamp(2rem,4vw,3.25rem)] font-bold leading-none tabular-nums">{m.value}</dd>
                <dt className="mt-1.5 text-sm text-steel md:mt-0">{m.label}</dt>
              </div>
            ))}
          </dl>
          <div className="md:col-span-4">
            <p className="text-sm text-steel">The problem</p>
            <p className="mt-2 text-bone/80">{br.problem}</p>
          </div>
          <div className="md:col-span-4">
            <p className="text-sm text-steel">The approach</p>
            <p className="mt-2 text-bone/80">{br.approach}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <CaseStudyDialog study={br} />
          <p className="text-sm text-steel">{br.linkNote}</p>
        </div>
      </article>

      {/* ---------------------------------------------------------- Archive */}
      <div data-reveal="" className="mt-36 sm:mt-48">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-hair pt-6">
          <h3 className="font-serif text-[1.9rem] italic">Also on GitHub</h3>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ink-link inline-flex items-center gap-1 text-[0.9375rem] text-steel hover:text-bone"
          >
            All repositories
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <ul className="no-scrollbar -mx-[var(--gutter)] mt-8 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-0 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {archive.map((r) => (
            <li
              key={r.name}
              className="w-[78vw] max-w-[22rem] shrink-0 snap-start border-l border-hair first:border-l-0 lg:w-auto lg:max-w-none [&:first-child>a]:pl-0"
            >
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col px-6 py-2"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="w-semi text-xl font-bold leading-tight tracking-[-0.01em] transition-colors group-hover:text-lime">
                    {r.name}
                  </span>
                  <ArrowUpRight
                    className="mt-1 size-4 shrink-0 text-steel transition-transform duration-300 ease-probe group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                    aria-hidden="true"
                  />
                </span>
                {r.status && <span className="mt-2 text-[0.8125rem] text-violet">{r.status}</span>}
                <span className="mt-3 text-[0.9375rem] leading-relaxed text-bone/70">{r.note}</span>
                <span className="mt-auto pt-5 text-[0.8125rem] text-steel">{r.stack}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
