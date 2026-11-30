import { motion, useScroll, useTransform } from "framer-motion";
import { HeartHandshake, Lock, Scale } from "lucide-react";
import { useRef } from "react";
import img from "@/assets/human-machine.jpg";
import { Reveal } from "./shared";

const PILLARS = [
  { icon: HeartHandshake, title: "Human first", text: "Technology that serves people, never the reverse." },
  { icon: Lock, title: "Privacy by design", text: "Your mind and data stay yours — always." },
  { icon: Scale, title: "Ethical by default", text: "Transparent systems with humans in control." },
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  return (
    <section id="about" ref={ref} className="relative scroll-mt-20 py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[2rem] border border-border">
            <motion.img style={{ y }} src={img} alt="A human hand and a robotic hand reaching toward each other with a spark of light" width={1024} height={1024} loading="lazy" className="aspect-square w-full scale-110 object-cover" />
            <div className="absolute inset-0 bg-linear-to-tr from-background/70 via-transparent to-violet/20" />
          </div>
          <div className="glass absolute -bottom-6 left-6 right-6 rounded-2xl p-5 sm:left-auto sm:w-64">
            <p className="font-display text-xs tracking-[0.25em] text-cyan">MISSION</p>
            <p className="mt-2 text-sm">Augment intelligence. Preserve humanity.</p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-cyan">About CYBERNEX</p>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">A future built <span className="text-neon">together</span></h2>
          <p className="mt-6 text-lg text-muted-foreground">CYBERNEX is a fictional vision of responsible human-machine collaboration. We imagine a world where cybernetics expands human potential — sharper thinking, restored abilities, deeper connection — without surrendering autonomy, identity or empathy.</p>
          <p className="mt-4 text-muted-foreground">Every concept begins with one question: does this make us more human? If the answer isn’t yes, it doesn’t get built.</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {PILLARS.map((p) => (
              <li key={p.title} className="glass rounded-xl p-5 transition-colors hover:border-cyan">
                <p.icon className="h-6 w-6 text-cyan" />
                <h3 className="mt-3 text-sm font-bold">{p.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
