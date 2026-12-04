"use client";

import { useEffect, useRef, useState } from "react";
import { archive, caseStudies, nav, profile, skillGroups, skills } from "@/content/profile";
import { startBreachDrill } from "@/components/ui/BreachDrill";

type Line = { kind: "in" | "out" | "err" | "ok"; text: string; href?: string };

const SECTIONS = ["top", ...nav.map((n) => n.id)];
const COMMANDS = ["help", "whoami", "ls", "about", "work", "skills", "contact", "resume", "open", "date", "nmap", "breach", "hire", "clear", "history", "sudo"];

function run(raw: string, history: string[]): Line[] | "clear" {
  const input = raw.trim();
  const [cmd, ...args] = input.split(/\s+/);
  const arg = args.join(" ");
  const out = (text: string, href?: string): Line => ({ kind: "out", text, href });

  switch (cmd?.toLowerCase()) {
    case "":
      return [];
    case "help":
      return [
        out("whoami      who this is"),
        out("about       the short version"),
        out("work        projects, with links"),
        out("skills      what's on the résumé"),
        out("contact     ways to reach me"),
        out("resume      open the résumé PDF"),
        out("open <id>   jump to: " + SECTIONS.join(", ")),
        out("date        time in Dehradun"),
        out("nmap        scan this host"),
        out("breach      run a containment drill"),
        out("hire        start an email to me"),
        out("clear       wipe the screen"),
      ];
    case "whoami":
      return [out(`${profile.name}. Cybersecurity undergraduate, UPES, class of 2027.`)];
    case "about":
      return [out(profile.summary)];
    case "ls":
      return [out("about  work/  experience  skills  contact  resume.pdf")];
    case "work":
    case "projects":
      return [
        ...caseStudies.map((c) => out(`${c.title}: ${c.oneLiner}`, `#${c.slug}`)),
        ...archive.map((a) => out(`${a.name} (GitHub)`, a.href)),
      ];
    case "skills":
      return skillGroups.map((g) =>
        out(`${g.label}: ${skills.filter((s) => s.group === g.id).map((s) => s.term).join(", ")}`),
      );
    case "contact":
      return [
        out(profile.email, `mailto:${profile.email}`),
        out("LinkedIn", profile.linkedin),
        out("GitHub", profile.github),
      ];
    case "resume":
    case "cv":
      if (typeof window !== "undefined") window.open(profile.resume, "_blank", "noopener");
      return [{ kind: "ok", text: "Opening the résumé in a new tab." }, out("resume.pdf", profile.resume)];
    case "open":
    case "cd": {
      const id = arg.replace(/^[#~/]+/, "").toLowerCase() || "top";
      if (!SECTIONS.includes(id)) return [{ kind: "err", text: `No section called "${arg}". Try: ${SECTIONS.join(", ")}` }];
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      return [{ kind: "ok", text: `Jumping to ${id}.` }];
    }
    case "date":
      return [
        out(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: profile.timeZone,
            dateStyle: "full",
            timeStyle: "short",
          }).format(new Date()) + " (Dehradun)",
        ),
      ];
    case "history":
      return history.length ? history.map((h, i) => out(`${String(i + 1).padStart(3)}  ${h}`)) : [out("Nothing yet.")];
    case "clear":
      return "clear";
    case "nmap":
      return [
        out("Starting scan of apurvaansh.sharma"),
        out("PORT      STATE  SERVICE"),
        out("22/tcp    open   curiosity"),
        out("80/tcp    open   portfolio (you are here)"),
        out("443/tcp   open   work          try: work"),
        out("8443/tcp  open   resume        try: resume"),
        out("9999/tcp  open   coffee chat   try: hire"),
        { kind: "ok", text: "1 host up. 0 honeypots detected. Probably." },
      ];
    case "breach":
      if (typeof window !== "undefined") window.setTimeout(startBreachDrill, 250);
      return [{ kind: "ok", text: "Starting a containment drill. Press Esc to end it." }];
    case "hire":
      if (typeof window !== "undefined")
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Saw your portfolio")}`;
      return [{ kind: "ok", text: "Good call. Opening a new email." }, out(profile.email, `mailto:${profile.email}`)];
    case "cat":
      return arg
        ? [{ kind: "err", text: `${arg} is a honeypot. Your interest has been noted.` }]
        : [out("cat what? Try: cat secrets.txt")];
    case "sudo":
      if (args[0]?.toLowerCase() === "hire") return run("hire", history);
      return [{ kind: "err", text: "Permission denied. This attempt has been written to a tamper-evident audit log." }];
    case "rm":
      if (typeof window !== "undefined") window.setTimeout(startBreachDrill, 350);
      return [
        { kind: "err", text: "Blocked by policy: destructive command. A human would have to approve this." },
        out("Running a containment drill instead."),
      ];
    case "echo":
      return [out(arg)];
    case "exit":
      return [out("There's no leaving. But the contact links are right there.")];
    default:
      return [{ kind: "err", text: `command not found: ${cmd}. Type "help" for the list.` }];
  }
}

export function Shell() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: 'Type "help" to see what this shell can do.' },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = run(value, history);
    const next = value.trim() ? [...history, value.trim()] : history;
    setHistory(next);
    setCursor(null);
    if (res === "clear") setLines([]);
    else setLines((l): Line[] => [...l, { kind: "in" as const, text: value }, ...res].slice(-80));
    setValue("");
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const c = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(c);
      setValue(history[c]);
    } else if (e.key === "ArrowDown" && cursor !== null) {
      e.preventDefault();
      const c = cursor + 1;
      if (c >= history.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(c);
        setValue(history[c]);
      }
    } else if (e.key === "Tab" && value && !value.includes(" ")) {
      const hit = COMMANDS.filter((c) => c.startsWith(value.toLowerCase()));
      if (hit.length === 1) {
        e.preventDefault();
        setValue(hit[0] + " ");
      }
    }
  };

  return (
    <div
      className="flex h-[22rem] flex-col border border-hair bg-void-2/80 font-mono transition-colors focus-within:border-lime/60 text-[0.8125rem] sm:h-[24rem]"
      onClick={() => input.current?.focus()}
    >
      <div className="flex items-center justify-between border-b border-hair px-4 py-2.5 text-steel">
        <span>guest@apurvaansh: ~</span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-hair-2" />
          <span className="size-2 rounded-full bg-hair-2" />
          <span className="size-2 rounded-full bg-lime/80" />
        </span>
      </div>
      <div ref={screen} className="flex-1 space-y-1 overflow-y-auto px-4 py-3" role="log" aria-live="polite" aria-label="Shell output">
        {lines.map((l, i) => (
          <p
            key={i}
            className={`whitespace-pre-wrap break-words ${
              l.kind === "in" ? "text-bone" : l.kind === "err" ? "text-violet" : l.kind === "ok" ? "text-lime" : "text-bone/65"
            }`}
          >
            {l.kind === "in" && <span className="text-lime">› </span>}
            {l.href ? (
              <a
                href={l.href}
                className="underline decoration-hair-2 underline-offset-4 hover:text-lime"
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {l.text}
              </a>
            ) : (
              l.text
            )}
          </p>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 border-t border-hair px-4 py-3">
        <label htmlFor="shell-input" className="text-lime">
          ›<span className="sr-only">Command</span>
        </label>
        <input
          id="shell-input"
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKey}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="help"
          className="min-w-0 flex-1 bg-transparent text-bone caret-lime outline-none placeholder:text-steel/60"
        />
        <button type="submit" className="text-steel hover:text-lime">
          Run
        </button>
      </form>
    </div>
  );
}
