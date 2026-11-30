import { motion, useReducedMotion } from "framer-motion";
import { Activity, Battery, Eye, ShieldCheck, Thermometer, Wifi } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal, SectionHeading } from "./shared";

const NODES = [[50, 50], [20, 25], [80, 22], [15, 72], [85, 75], [35, 88], [65, 90], [50, 12], [30, 50], [70, 50]] as const;
const LINKS = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 8], [0, 9], [1, 7], [2, 7], [3, 5], [4, 6], [5, 6], [8, 1], [9, 2], [8, 3], [9, 4]] as const;

function NeuralMap() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Simulated neural activity network">
      {LINKS.map(([a, b], i) => {
        const p = NODES[a]; const q = NODES[b];
        if (!p || !q) return null;
        return (
          <g key={i}>
            <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="var(--border)" strokeWidth=".4" />
            <motion.line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={i % 2 ? "var(--cyan)" : "var(--violet)"} strokeWidth=".6"
              strokeDasharray="4 30" animate={{ strokeDashoffset: [34, 0] }} transition={{ duration: 2 + (i % 4) * 0.5, repeat: Infinity, ease: "linear" }} />
          </g>
        );
      })}
      {NODES.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={i === 0 ? 3.5 : 1.8} fill={i === 0 ? "var(--cyan)" : "var(--background)"} stroke="var(--cyan)" strokeWidth=".5"
          animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }} />
      ))}
    </svg>
  );
}

function Wave() {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setT((v) => v + 1), 120);
    return () => clearInterval(id);
  }, []);
  const pts = Array.from({ length: 40 }, (_, i) => `${i * 2.6},${20 + Math.sin((i + t) / 2.5) * 8 + Math.sin((i + t) / 1.3) * 4}`).join(" ");
  return <svg viewBox="0 0 100 40" className="h-16 w-full" aria-hidden><polyline points={pts} fill="none" stroke="var(--cyan)" strokeWidth="1" /></svg>;
}

const STATUS = [
  { icon: Activity, label: "Cognitive load", value: 64, color: "bg-cyan" },
  { icon: Battery, label: "Core energy", value: 87, color: "bg-violet" },
  { icon: Thermometer, label: "Thermal balance", value: 42, color: "bg-cyan" },
  { icon: Wifi, label: "Neural bandwidth", value: 93, color: "bg-violet" },
];

export function Interface() {
  const reducedMotion = useReducedMotion();
  return (
    <section id="interface" tabIndex={-1} className="section-band relative">
      <div className="absolute inset-0 cyber-grid opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Interactive interface" title={<>Inside the <span className="text-neon">cyborg mind</span></>} text="A holographic look at how an augmented system might monitor itself in real time." />
        <Reveal className="mt-10">
          <div className="glass relative overflow-hidden rounded-3xl p-4 glow-violet sm:p-6">
            <div className="mb-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border pb-4 sm:flex sm:justify-between">
              <div className="col-span-2 flex min-w-0 items-center gap-3 sm:col-span-1"><span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-cyan" /><span className="font-display text-xs tracking-[0.1em] sm:text-sm sm:tracking-[0.2em]">CNX-OS // UNIT 07</span></div>
              <span className="col-span-2 rounded-full border border-violet/50 bg-violet/10 px-3 py-1 text-xs font-medium leading-relaxed text-foreground">Simulated concept data — not real measurements</span>
            </div>
            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-6">
              <div className="relative min-w-0 border-b border-border pb-4 md:border-b-0 md:border-r md:pr-6 md:pb-0">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Neural activity map · simulated</p>
                 <div className="mx-auto aspect-square w-full max-w-[22rem]"><NeuralMap /></div>
              </div>
              <div className="grid min-w-0 grid-cols-2 content-start gap-3">
                {STATUS.map((s, i) => (
                  <div key={s.label} className="min-w-0 rounded-lg border border-border bg-background/60 p-3 sm:p-4">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 text-xs sm:text-sm">
                      <span className="flex min-w-0 flex-col gap-2 text-muted-foreground lg:flex-row"><s.icon className="h-4 w-4 shrink-0 text-cyan" />{s.label}</span>
                      <span className="shrink-0 font-display text-foreground">{s.value}%</span>
                    </div>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted" role="meter" aria-label={s.label} aria-valuenow={s.value} aria-valuemin={0} aria-valuemax={100}>
                      <motion.div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.value}%` }} initial={reducedMotion ? false : { width: 0 }} whileInView={{ width: `${s.value}%` }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0 : 1.2, delay: reducedMotion ? 0 : i * 0.15 }} />
                    </div>
                  </div>
                ))}
                <div className="col-span-2 rounded-lg border border-border bg-background/60 p-3 sm:p-4">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Synaptic waveform · simulated</p>
                  <Wave />
                </div>
                <div className="col-span-2 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border bg-background/60 p-4"><ShieldCheck className="h-5 w-5 text-cyan" /><p className="mt-2 text-xs text-muted-foreground">Ethics core</p><p className="font-display text-sm">ENGAGED</p></div>
                  <div className="rounded-xl border border-border bg-background/60 p-4"><Eye className="h-5 w-5 text-violet" /><p className="mt-2 text-xs text-muted-foreground">Vision array</p><p className="font-display text-sm">CALIBRATED</p></div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
