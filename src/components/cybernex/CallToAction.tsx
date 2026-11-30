import { ArrowUpRight } from "lucide-react";
import { NeonButton, Reveal } from "./shared";

export function CallToAction() {
  return (
    <section id="contact" tabIndex={-1} className="section-band relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border px-5 py-10 text-center sm:p-12 lg:p-16">
            <div className="absolute inset-0 bg-linear-to-br from-cyan/15 via-background to-violet/25" aria-hidden />
            <div className="absolute inset-0 cyber-grid" aria-hidden />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan">Join the evolution</p>
              <h2 className="mt-5 text-3xl font-black sm:text-5xl lg:text-6xl">The Future <span className="text-neon">Begins Now.</span></h2>
              <p className="mx-auto mt-6 max-w-xl text-muted-foreground sm:text-lg">Step into a world where intelligence has no limits — and humanity stays at the center of it all.</p>
              <NeonButton href="#technology" className="mt-10">Enter the technology <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></NeonButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
