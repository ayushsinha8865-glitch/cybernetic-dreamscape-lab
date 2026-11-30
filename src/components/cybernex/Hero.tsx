import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useMemo, useRef } from "react";
import hero from "@/assets/cyborg-hero.jpg";
import { NeonButton } from "./shared";

function Particles() {
  // deterministic positions so SSR and client match
  const dots = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    left: (i * 37) % 100, top: (i * 53) % 100, size: 1 + (i % 3), dur: 6 + (i % 5) * 2, delay: (i % 7) * 0.6,
  })), []);
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {dots.map((d, i) => (
        <motion.span key={i} className={`absolute rounded-full ${i % 3 ? "bg-cyan" : "bg-violet"}`}
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size * 2, height: d.size * 2 }}
          animate={{ y: [0, -40, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="cyber-grid absolute inset-0" aria-hidden />
      <div className="absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-violet/20 blur-[120px]" aria-hidden />
      <div className="absolute -right-20 bottom-0 h-[24rem] w-[24rem] rounded-full bg-cyan/15 blur-[120px]" aria-hidden />
      <Particles />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <motion.div style={{ opacity: fade }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" /><span className="relative h-2 w-2 rounded-full bg-cyan" /></span>
            Next-gen cybernetics
          </p>
          <h1 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            Beyond Human <span className="text-neon animate-flicker block">Intelligence.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg text-muted-foreground sm:text-xl">
            Where humanity meets technology. Discover the next evolution of intelligent existence.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <NeonButton href="#technology">Explore Technology <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></NeonButton>
            <NeonButton href="#about" variant="ghost">Discover More</NeonButton>
          </div>
          <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8">
            {[["4", "Core systems"], ["5", "Eras mapped"], ["∞", "Possibilities"]].map(([v, l]) => (
              <div key={l}><dt className="sr-only">{l}</dt><dd className="font-display text-2xl font-bold text-cyan">{v}</dd><p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{l}</p></div>
            ))}
          </dl>
        </motion.div>

        <motion.div style={{ y }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2 }} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative overflow-hidden rounded-[2rem] border border-border glow-cyan">
            <img src={hero} alt="Cyborg with chrome facial plating and glowing cyan eyes" width={1024} height={1280} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
            <div className="animate-scan absolute inset-x-0 h-24 bg-linear-to-b from-transparent via-cyan/25 to-transparent" aria-hidden />
            <div className="absolute inset-0 cyber-grid opacity-40" aria-hidden />
          </div>
          {/* holographic HUD chips */}
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="glass absolute -left-4 top-10 rounded-xl px-4 py-3 text-xs sm:-left-10">
            <p className="text-muted-foreground">Neural sync</p><p className="font-display text-lg text-cyan">98.7%</p>
          </motion.div>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity }} className="glass absolute -right-3 bottom-16 rounded-xl px-4 py-3 text-xs sm:-right-8">
            <p className="text-muted-foreground">Ocular link</p><p className="font-display text-lg text-violet">ONLINE</p>
          </motion.div>
          <p className="absolute -bottom-7 right-2 text-[10px] uppercase tracking-widest text-muted-foreground">Concept visual · simulated readouts</p>
        </motion.div>
      </div>
      <a href="#technology" aria-label="Scroll to technology" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground hover:text-cyan md:block">
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
