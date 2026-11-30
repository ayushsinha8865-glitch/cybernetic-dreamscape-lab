import { motion } from "framer-motion";
import { BrainCircuit, Cpu, Fingerprint, Sparkles } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const ITEMS = [
  { icon: BrainCircuit, title: "Neural Intelligence", text: "Synthetic neural lattices that mirror biological cognition, reasoning in parallel across millions of pathways.", tag: "01" },
  { icon: Cpu, title: "Cybernetic Integration", text: "Bio-compatible hardware that fuses seamlessly with the human nervous system — light, quiet, invisible.", tag: "02" },
  { icon: Sparkles, title: "Adaptive Learning", text: "Systems that evolve with their host, refining every response through continuous, private feedback loops.", tag: "03" },
  { icon: Fingerprint, title: "Human-Machine Interface", text: "Thought-driven control with tactile feedback, translating intent into action in a heartbeat.", tag: "04" },
];

export function Technology() {
  return (
    <section id="technology" tabIndex={-1} className="section-band relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Advanced technology" title={<>Engineered for the <span className="text-neon">augmented era</span></>} text="Four foundational systems power the CYBERNEX concept — each designed to amplify, never replace, what makes us human." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-6">
          {ITEMS.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.1}>
              <motion.article whileHover={{ y: -8 }} className="group glass relative h-full overflow-hidden rounded-2xl p-7 transition-colors duration-300 hover:border-cyan">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan/0 blur-3xl transition-all duration-500 group-hover:bg-cyan/25" aria-hidden />
                <div className="flex items-start justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-xl border border-border bg-muted text-cyan transition-all duration-300 group-hover:bg-neon group-hover:text-primary-foreground group-hover:glow-cyan">
                    <it.icon className="h-7 w-7" />
                  </div>
                  <span className="font-display text-sm text-muted-foreground">{it.tag}</span>
                </div>
                <h3 className="mt-6 text-lg font-bold">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
                <div className="mt-6 h-px w-full origin-left scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100" />
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
