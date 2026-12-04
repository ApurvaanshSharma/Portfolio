"use client";

import { useEffect, useRef } from "react";
import { mulberry32, type FieldApi, type Probe } from "./probe";

type Node = { x: number; y: number; decoy: boolean; links: number[]; flaggedAt?: number };
type Packet = { from: number; to: number; t: number; speed: number };

const LIME = "203, 255, 63";
const VIOLET = "156, 140, 255";
const BONE = "231, 229, 222";

/**
 * A quiet field of network nodes. Wherever the probe passes, links light up,
 * real hosts glow lime and decoys (honeypots) reveal themselves in violet.
 * Decoys can be flagged with a click; flagged ones stay marked.
 */
export function ProbeField({
  probe,
  active,
  reduced,
  apiRef,
  onTotals,
}: {
  probe: React.RefObject<Probe>;
  active: boolean;
  reduced: boolean;
  apiRef: React.RefObject<FieldApi | null>;
  onTotals: (found: number, total: number) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef<{ nodes: Node[]; packets: Packet[]; w: number; h: number; dpr: number }>({
    nodes: [],
    packets: [],
    w: 0,
    h: 0,
    dpr: 1,
  });
  const draw = useRef<(dt: number) => void>(() => {});
  const flags = useRef<{ count: number; at: Map<number, number> }>({ count: 0, at: new Map() });
  const report = useRef(onTotals);
  useEffect(() => {
    report.current = onTotals;
  }, [onTotals]);

  // Flagging: the nearest decoy within reach of the click.
  useEffect(() => {
    apiRef.current = {
      flagAt(x, y, radius) {
        const { nodes } = state.current;
        const total = nodes.filter((n) => n.decoy).length;
        let best = -1,
          bestD = radius;
        nodes.forEach((n, i) => {
          if (!n.decoy) return;
          const d = Math.hypot(n.x - x, n.y - y);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        const f = flags.current;
        if (best < 0) return { hit: null, found: f.at.size, total };
        if (f.at.has(best)) return { hit: "again", found: f.at.size, total };
        const now = performance.now();
        f.at.set(best, now);
        nodes[best].flaggedAt = now;
        return { hit: "new", found: f.at.size, total };
      },
    };
    return () => {
      apiRef.current = null;
    };
  }, [apiRef]);

  // Build the field for the current size.
  useEffect(() => {
    const c = canvas.current!;
    const build = () => {
      const rect = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(rect.width * dpr);
      c.height = Math.round(rect.height * dpr);
      const w = rect.width,
        h = rect.height;
      const rand = mulberry32(1149);
      const count = Math.max(36, Math.min(120, Math.round((w * h) / 15000)));

      // Jittered grid gives an even, organic spread.
      const cols = Math.ceil(Math.sqrt((count * w) / h));
      const rows = Math.ceil(count / cols);
      const nodes: Node[] = [];
      for (let r = 0; r < rows; r++) {
        for (let q = 0; q < cols; q++) {
          if (nodes.length >= count) break;
          const cx = ((q + 0.5) / cols) * w + (rand() - 0.5) * (w / cols) * 0.8;
          const cy = ((r + 0.5) / rows) * h + (rand() - 0.5) * (h / rows) * 0.8;
          nodes.push({ x: cx, y: cy, decoy: rand() < 0.14, links: [] });
        }
      }
      // Link each node to its two nearest neighbours.
      nodes.forEach((n, i) => {
        const near = nodes
          .map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
          .filter((o) => o.j !== i)
          .sort((a, b) => a.d - b.d)
          .slice(0, 2);
        for (const { j } of near) {
          if (!n.links.includes(j)) n.links.push(j);
          if (!nodes[j].links.includes(i)) nodes[j].links.push(i);
        }
      });
      const packets: Packet[] = Array.from({ length: Math.round(count / 8) }, () => {
        const from = Math.floor(rand() * nodes.length);
        const to = nodes[from].links[Math.floor(rand() * nodes[from].links.length)];
        return { from, to, t: rand(), speed: 0.25 + rand() * 0.35 };
      });
      // Keep flags across a resize that leaves the field the same; otherwise start over.
      const f = flags.current;
      if (f.count !== nodes.length) {
        f.count = nodes.length;
        f.at.clear();
      }
      f.at.forEach((t, i) => (nodes[i].flaggedAt = t));
      state.current = { nodes, packets, w, h, dpr };
      report.current(
        f.at.size,
        nodes.filter((n) => n.decoy).length,
      );
      draw.current(0);
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const reducedRef = useRef(reduced);
  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  // Drawing.
  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains") || "monospace";

    draw.current = (dt: number) => {
      const { nodes, packets, w, h, dpr } = state.current;
      const p = probe.current;
      if (!nodes.length) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const R = Math.max(140, Math.min(240, w * 0.16));
      const s = p.strength;
      const near = (x: number, y: number) => {
        if (s <= 0.001) return 0;
        const d = Math.hypot(x - p.x, y - p.y);
        return d > R ? 0 : (1 - d / R) ** 1.6 * s;
      };

      // Soft light under the probe.
      if (s > 0.01) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R * 1.5);
        g.addColorStop(0, `rgba(${LIME}, ${0.075 * s})`);
        g.addColorStop(1, `rgba(${LIME}, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(p.x - R * 1.5, p.y - R * 1.5, R * 3, R * 3);
      }

      // Links.
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (const j of a.links) {
          if (j < i) continue;
          const b = nodes[j];
          const k = near((a.x + b.x) / 2, (a.y + b.y) / 2);
          ctx.strokeStyle = k > 0 ? `rgba(${LIME}, ${0.06 + k * 0.4})` : `rgba(${BONE}, 0.055)`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Packets travelling along links.
      for (const pk of packets) {
        if (dt > 0) {
          pk.t += pk.speed * dt;
          if (pk.t >= 1) {
            pk.t = 0;
            pk.from = pk.to;
            const ls = nodes[pk.from].links;
            pk.to = ls[Math.floor(Math.random() * ls.length)];
          }
        }
        const a = nodes[pk.from],
          b = nodes[pk.to];
        const x = a.x + (b.x - a.x) * pk.t,
          y = a.y + (b.y - a.y) * pk.t;
        const k = near(x, y);
        ctx.fillStyle = k > 0 ? `rgba(${LIME}, ${0.5 + k * 0.5})` : `rgba(${BONE}, 0.28)`;
        ctx.fillRect(x - 1, y - 1, 2, 2);
      }

      // Nodes.
      ctx.font = `10px ${font}, monospace`;
      ctx.textBaseline = "middle";
      const now = performance.now();
      for (const n of nodes) {
        const k = near(n.x, n.y);
        if (n.flaggedAt !== undefined) {
          // Flagged decoys stay marked, with a ring that ripples out once.
          const t = (now - n.flaggedAt) / 900;
          if (t < 1 && !reducedRef.current) {
            ctx.strokeStyle = `rgba(${VIOLET}, ${0.8 * (1 - t)})`;
            ctx.beginPath();
            ctx.arc(n.x, n.y, 6 + 34 * (1 - (1 - t) ** 3), 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.strokeStyle = `rgba(${VIOLET}, 0.95)`;
          ctx.fillStyle = `rgba(${VIOLET}, 1)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
          if (k > 0.18) {
            ctx.fillStyle = `rgba(${VIOLET}, ${Math.min(1, (k - 0.18) * 2.5)})`;
            ctx.fillText("flagged", n.x + 12, n.y);
          }
          continue;
        }
        if (k <= 0) {
          ctx.fillStyle = `rgba(${BONE}, 0.32)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.3, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }
        if (n.decoy) {
          ctx.strokeStyle = `rgba(${VIOLET}, ${0.35 + k * 0.65})`;
          ctx.fillStyle = `rgba(${VIOLET}, ${0.25 + k * 0.75})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2 + k * 4, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
          ctx.fill();
          if (k > 0.18) {
            ctx.fillStyle = `rgba(${VIOLET}, ${Math.min(1, (k - 0.18) * 2.5)})`;
            ctx.fillText("decoy", n.x + 10, n.y);
          }
        } else {
          ctx.fillStyle = `rgba(${LIME}, ${0.4 + k * 0.6})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.4 + k * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // On touch screens there is no cursor, so draw the probe itself.
      if (p.touch && s > 0.05) {
        ctx.strokeStyle = `rgba(${BONE}, ${0.6 * s})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 16, 0, Math.PI * 2);
        ctx.stroke();
      }
    };
    draw.current(0);
  }, [probe]);

  // Animation loop, only while visible and allowed.
  useEffect(() => {
    if (!active) return;
    let raf = 0,
      last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const p = probe.current;
      p.strength += (p.target - p.strength) * Math.min(1, dt * 6);
      draw.current(reduced ? 0 : dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, probe]);

  return <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />;
}
