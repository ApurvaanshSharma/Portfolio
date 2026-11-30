"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useOnScreen, useReducedMotionPref } from "@/lib/hooks";

const GATES = ["authorize", "correlate", "score risk", "approve"] as const;
// Horizontal positions (%) of: agent, the four gates, tool.
const X = { agent: 3, gates: [24, 42, 60, 78], tool: 97 };

type Verdict = "allowed" | "held" | "blocked";
type Scenario = { call: string; stop: number; verdict: Verdict; reason: string };

// Made-up example calls that show the three possible outcomes.
const SCENARIOS: Scenario[] = [
  { call: 'read_file("notes.md")', stop: 4, verdict: "allowed", reason: "in scope for this session" },
  { call: 'send_email(to="everyone")', stop: 3, verdict: "held", reason: "risky, waiting for a human" },
  { call: 'run_shell("curl … | sh")', stop: 1, verdict: "blocked", reason: "follows an injected instruction" },
];

const verdictColor: Record<Verdict, string> = {
  allowed: "var(--color-lime)",
  held: "var(--color-bone)",
  blocked: "var(--color-violet)",
};

const stopX = (s: number) => (s >= GATES.length ? X.tool : X.gates[s]);

/**
 * Illustrates AgentShield-X's decision flow: a tool call leaves the agent,
 * passes the checks, and is allowed, held for approval, or blocked.
 * Every decision lands in the audit log.
 */
export function InterceptPipeline() {
  const ref = useRef<HTMLElement>(null);
  const visible = useOnScreen(ref, "-10% 0px");
  const reduced = useReducedMotionPref();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"travel" | "verdict">("travel");
  const [log, setLog] = useState<Scenario[]>([]);
  const [cycle, setCycle] = useState(0);

  const s = SCENARIOS[i];

  // After a verdict, pause, then move to the next call.
  useEffect(() => {
    if (phase !== "verdict" || !visible) return;
    const t = window.setTimeout(() => {
      const next = (i + 1) % SCENARIOS.length;
      if (next === 0) {
        setLog([]);
        setCycle((c) => c + 1);
      }
      setI(next);
      setPhase("travel");
    }, 2300);
    return () => window.clearTimeout(t);
  }, [phase, visible, i]);

  const settle = () => {
    setPhase("verdict");
    setLog((l) => [...l, s]);
  };

  const showStatic = reduced;
  const rows = showStatic ? SCENARIOS : log;

  return (
    <figure ref={ref} className="relative border border-hair bg-void-2/70 p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[0.8125rem]">
        <span className="text-steel">Incoming tool call</span>
        <code className="font-mono text-bone">{showStatic ? "three examples" : s.call}</code>
      </div>

      {/* Track */}
      <div className="relative my-6 h-40 sm:h-44" aria-hidden="true">
        <div className="absolute inset-x-[3%] top-1/2 h-px bg-hair-2" />

        <Endpoint x={X.agent} label="agent" />
        <Endpoint x={X.tool} label="tool" align="right" />

        {GATES.map((g, gi) => {
          const passed = !showStatic && phase === "verdict" && gi < s.stop;
          const stoppedHere = !showStatic && phase === "verdict" && gi === s.stop;
          return (
            <div key={g} className="absolute top-0 h-full -translate-x-1/2" style={{ left: `${X.gates[gi]}%` }}>
              <span
                className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[0.6875rem] transition-colors duration-300 sm:text-xs ${
                  gi % 2 === 0 ? "top-[22%] -translate-y-[calc(100%+0.5rem)]" : "bottom-[22%] translate-y-[calc(100%+0.5rem)]"
                }`}
                style={{ color: stoppedHere ? verdictColor[s.verdict] : passed ? "var(--color-bone)" : "var(--color-steel)" }}
              >
                {g}
              </span>
              <span
                className="absolute left-1/2 top-[22%] h-[56%] w-3 -translate-x-1/2 border-x transition-colors duration-300"
                style={{
                  borderColor: stoppedHere ? verdictColor[s.verdict] : passed ? "rgb(203 255 63 / 0.55)" : "var(--color-hair-2)",
                }}
              />
            </div>
          );
        })}

        {!showStatic && visible && (
          <motion.span
            key={`${cycle}-${i}`}
            className="absolute top-1/2 block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
            initial={{ left: `${X.agent}%`, backgroundColor: "#e7e5de" }}
            animate={{
              left: `${stopX(s.stop)}%`,
              backgroundColor: phase === "verdict" ? verdictColor[s.verdict] : "#e7e5de",
              scale: phase === "verdict" ? 1.35 : 1,
            }}
            transition={{ left: { duration: 0.45 + s.stop * 0.38, ease: [0.45, 0, 0.2, 1] }, default: { duration: 0.3 } }}
            onAnimationComplete={() => phase === "travel" && settle()}
          />
        )}
      </div>

      {/* Audit log */}
      <div className="border-t border-hair pt-4">
        <p className="text-[0.8125rem] text-steel">Audit log, tamper-evident</p>
        <ol className="mt-3 min-h-[8.5rem] space-y-2.5 font-mono text-[0.75rem] sm:text-[0.8125rem]" aria-live="polite">
          {rows.map((r, k) => (
            <li key={`${cycle}-${k}`} className="grid grid-cols-[4.5rem_1fr] gap-3 sm:grid-cols-[5rem_1fr]">
              <span style={{ color: verdictColor[r.verdict] }}>{r.verdict}</span>
              <span className="min-w-0 text-bone/80">
                <span className="break-all">{r.call}</span>
                <span className="block text-steel">{r.reason}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="mt-5 text-[0.8125rem] text-steel">
        How the checks decide, shown with made-up calls. Not real traffic.
      </figcaption>
    </figure>
  );
}

function Endpoint({ x, label, align = "left" }: { x: number; label: string; align?: "left" | "right" }) {
  return (
    <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%` }}>
      <span className="block size-2.5 rotate-45 border border-bone/70 bg-void" />
      <span
        className={`absolute top-5 whitespace-nowrap font-mono text-[0.6875rem] text-steel sm:text-xs ${
          align === "right" ? "right-0" : "left-0"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
