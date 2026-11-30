import { profile } from "@/content/profile";
import { LocalTime } from "@/components/about/LocalTime";
import { MotionToggle } from "@/components/ui/MotionToggle";

export function Footer() {
  return (
    <footer className="relative">
      <div className="mx-auto flex max-w-[110rem] flex-col gap-6 border-t border-hair px-[var(--gutter)] pb-24 pt-8 text-sm text-steel sm:flex-row sm:pb-8 sm:pr-28 sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-bone">© 2026 {profile.name}</p>
          <p>
            Dehradun, <LocalTime /> IST
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <MotionToggle />
          <p className="max-w-[46ch] sm:text-right">
            Set in Archivo, Instrument Serif and JetBrains Mono. Built with Next.js. No trackers, no cookies.
          </p>
        </div>
      </div>
    </footer>
  );
}
