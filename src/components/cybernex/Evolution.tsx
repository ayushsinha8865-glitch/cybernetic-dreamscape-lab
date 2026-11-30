import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "./shared";

const ERAS = [
  { year: "1950s", title: "The Thinking Machine", text: "Early computing sparks the question: can machines think? The first dialogue between human and code begins." },
  { year: "1990s", title: "Wearable Era", text: "Prosthetics and wearables bring technology onto the body, extending what we can sense and do." },
  { year: "2020s", title: "Neural Interfaces", text: "Brain-computer research shows that intent can be read and translated into digital action." },
  { year: "2040s", title: "Symbiotic Systems", text: "A conceptual future of adaptive implants that learn alongside their hosts — always under human control." },
  { year: "Beyond", title: "CYBERNEX", text: "Our fictional vision: intelligence that is augmented, ethical and unmistakably human at its core." },
];

export function Evolution() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section id="evolution" tabIndex={-1} className="section-band relative">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading eyebrow="Evolution" title={<>From tools to <span className="text-neon">symbiosis</span></>} text="A conceptual timeline of how humans and machines have grown closer." />
        <div ref={ref} className="relative mt-12">
          <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2" aria-hidden />
          <motion.div style={{ height: h }} className="absolute left-4 top-0 w-px bg-neon glow-cyan md:left-1/2" aria-hidden />
          <ol className="space-y-8">
            {ERAS.map((e, i) => {
              const left = i % 2 === 0;
              return (
                <li key={e.year} className="relative grid md:grid-cols-2 md:gap-16">
                  <span className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-cyan bg-background glow-cyan md:left-1/2" aria-hidden />
                  <motion.div initial={{ opacity: 0, x: left ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7 }}
                    className={`ml-12 md:ml-0 ${left ? "md:text-right" : "md:col-start-2"}`}>
                    <div className="glass rounded-2xl p-6 transition-colors hover:border-cyan">
                      <p className="font-display text-sm tracking-[0.25em] text-cyan">{e.year}</p>
                      <h3 className="mt-2 text-xl font-bold">{e.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.text}</p>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
