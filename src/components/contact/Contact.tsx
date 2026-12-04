import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/content/profile";
import { CopyEmail } from "./CopyEmail";
import { Shell } from "./Shell";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pb-16 pt-24 sm:pt-32">
      <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
        <div data-reveal="" className="grid gap-8 border-t border-hair pt-8 lg:grid-cols-12 lg:gap-6">
          <h2
            id="contact-title"
            className="w-wide max-w-[14ch] text-[clamp(2.4rem,6vw,8rem)] font-black leading-[0.86] tracking-[-0.045em] lg:col-span-8"
          >
            Got something interesting in mind?
          </h2>
          <p className="max-w-[30ch] self-end font-serif text-[clamp(1.6rem,2.4vw,2.4rem)] italic leading-tight text-steel lg:col-span-4">
            Let&rsquo;s make it happen. Recruiters, builders, researchers and the plainly curious are all welcome.
          </p>
        </div>

        <div className="mt-16 grid gap-14 md:grid-cols-12 md:gap-6">
          <div data-reveal="1" className="md:col-span-6">
            <p className="text-sm text-steel">Write to me</p>
            <a
              href={`mailto:${profile.email}`}
              className="w-semi mt-2 block text-[clamp(1.2rem,2.3vw,2.4rem)] font-bold [overflow-wrap:anywhere] leading-tight tracking-[-0.02em] transition-colors hover:text-lime"
            >
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />

            <ul className="mt-12 border-t border-hair">
              {[
                { label: "LinkedIn", sub: "apurvaansh-sharma", href: profile.linkedin, external: true },
                { label: "GitHub", sub: "ApurvaanshSharma", href: profile.github, external: true },
              ].map((l) => (
                <li key={l.label} className="border-b border-hair">
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="w-semi text-2xl font-bold transition-colors group-hover:text-lime">{l.label}</span>
                      <span className="text-sm text-steel">{l.sub}</span>
                    </span>
                    <ArrowUpRight
                      className="size-5 text-steel transition-transform duration-300 ease-probe group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li className="border-b border-hair">
                <a href={profile.resume} download="Apurvaansh-Sharma-Resume.pdf" className="group flex items-center justify-between py-5">
                  <span className="flex items-baseline gap-4">
                    <span className="w-semi text-2xl font-bold transition-colors group-hover:text-lime">Résumé</span>
                    <span className="text-sm text-steel">PDF, 90 KB</span>
                  </span>
                  <Download
                    className="size-5 text-steel transition-transform duration-300 ease-probe group-hover:translate-y-1 group-hover:text-lime"
                    aria-hidden="true"
                  />
                  <span className="sr-only">Download</span>
                </a>
              </li>
            </ul>
          </div>

          <div data-reveal="2" className="md:col-span-5 md:col-start-8">
            <p className="mb-3 text-sm text-steel">Or ask the shell</p>
            <Shell />
          </div>
        </div>
      </div>
    </section>
  );
}
