import { Section } from "@/components/ui/Section";
import { LocalTime } from "./LocalTime";

const habits = [
  {
    title: "Attack your own work.",
    body: "AgentShield-X was evaluated against 32 scripted attacks and 16 benign tasks. The benign number matters as much as the attack one: a guard that blocks everything isn't a guard anyone will keep running.",
    href: "#agentshield-x",
  },
  {
    title: "Write it down.",
    body: "The Cisco internship design came with a 55-page report, a 14-scenario threat model and 13 validation tests. HoneyShield turned into a first-author paper at ICACSDF 2026.",
    href: "#blast-radius",
  },
  {
    title: "Make it run somewhere else.",
    body: "AgentShield-X ships as a Docker Compose stack and was verified on a second Windows machine. If it only works on my laptop, it doesn't work yet.",
    href: "#agentshield-x",
  },
];

export function About() {
  return (
    <Section
      id="about"
      title="Curious first, careful second."
      deck="Notes on what I build, how I learn, and the one part of a system I keep coming back to."
    >
      <div className="grid gap-16 md:grid-cols-12 md:gap-6">
        <div data-reveal="" className="md:col-span-7">
          <p className="max-w-[24ch] font-serif text-[clamp(1.9rem,3.6vw,3.25rem)] italic leading-[1.12] tracking-[-0.01em]">
            I keep returning to the moment a system decides whether to trust something: a tool call, a login, a
            packet. That decision is where I like to build.
          </p>

          <div className="mt-12 grid max-w-[66ch] gap-6 text-[1.0625rem] leading-relaxed text-bone/85 sm:grid-cols-2 sm:gap-8">
            <p>
              I&rsquo;m a Computer Science undergraduate at UPES in Dehradun, specialising in Cyber Security and
              Digital Forensics. Most of what I build sits between something that wants to act and the thing it
              wants to act on: an AI agent and its tools, an attacker and a server, one network segment and the
              next.
            </p>
            <p>
              I learn by building the whole loop. Collect the data, engineer the features, train the model, put an
              API in front of it, then try to break it. HoneyShield went from Cowrie logs and packet captures to a
              Flask API and a conference paper that way.
            </p>
          </div>
        </div>

        <aside data-reveal="2" aria-label="Margin notes" className="md:col-span-4 md:col-start-9">
          <dl className="divide-y divide-hair border-y border-hair text-[0.9375rem]">
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
              <dt className="text-steel">Studying</dt>
              <dd>
                B.Tech CSE, Cyber Security and Digital Forensics, UPES. Aug 2023 to Jun 2027 (expected), CGPA 7.42.
              </dd>
            </div>
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
              <dt className="text-steel">Local time</dt>
              <dd>
                Dehradun, <LocalTime /> IST
              </dd>
            </div>
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
              <dt className="text-steel">Exploring</dt>
              <dd>
                AI-agent runtime security, and detection engineering through{" "}
                <a
                  href="https://github.com/ApurvaanshSharma/vantara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-hair-2 hover:decoration-lime"
                >
                  Vantara
                </a>
                , a SIEM/SOAR platform in progress.
              </dd>
            </div>
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
              <dt className="text-steel">Next</dt>
              <dd>ISC2 Certified in Cybersecurity exam. The training is done.</dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="mt-24">
        <h3 data-reveal="" className="mb-8 font-serif text-2xl italic text-steel">Three habits, with receipts</h3>
        <ul className="grid border-t border-hair md:grid-cols-3">
          {habits.map((h, i) => (
            <li
              key={h.title}
              data-reveal={String(i + 1)}
              className="group border-b border-hair py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <p className="w-semi text-[1.6rem] font-bold leading-tight tracking-[-0.02em]">{h.title}</p>
              <p className="mt-4 max-w-[44ch] text-bone/75">{h.body}</p>
              <a href={h.href} className="ink-link mt-5 inline-block text-sm text-steel hover:text-lime">
                See the work it came from
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
