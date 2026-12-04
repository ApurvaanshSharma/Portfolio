import type { ReactNode } from "react";

export function Section({
  id,
  title,
  deck,
  children,
  className = "",
}: {
  id: string;
  title: ReactNode;
  deck?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-[110rem] px-[var(--gutter)]">
        <header data-reveal="" className="mb-14 grid gap-6 border-t border-hair pt-8 sm:mb-20 md:grid-cols-12">
          <h2
            id={`${id}-title`}
            className="w-semi text-[clamp(2.5rem,6.4vw,6.25rem)] font-extrabold leading-[0.92] tracking-[-0.03em] md:col-span-8"
          >
            {title}
          </h2>
          {deck && (
            <p className="max-w-[38ch] self-end font-serif text-[1.35rem] italic leading-snug text-steel md:col-span-4">
              {deck}
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
