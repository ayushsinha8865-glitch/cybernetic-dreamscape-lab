import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const NAV = [
  { label: "Home", href: "#home" },
  { label: "Technology", href: "#technology" },
  { label: "Features", href: "#interface" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: ReactNode; text?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.3em] text-cyan">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-base text-muted-foreground sm:text-lg">{text}</p>}
    </Reveal>
  );
}

export function NeonButton({ href, children, variant = "solid", className = "" }: { href: string; children: ReactNode; variant?: "solid" | "ghost"; className?: string }) {
  const base = "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan";
  const styles = variant === "solid"
    ? "bg-neon text-primary-foreground glow-cyan hover:scale-[1.04] hover:shadow-[0_0_40px_var(--cyan)]"
    : "glass text-foreground hover:border-cyan hover:text-cyan";
  return <a href={href} className={cn(base, styles, className)}>{children}</a>;
}
