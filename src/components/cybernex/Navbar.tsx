import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, NeonButton } from "./shared";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "glass border-x-0 border-t-0 py-3" : "py-5"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="relative rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-cyan after:absolute after:inset-x-4 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform hover:after:scale-x-100">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <NeonButton href="#technology" className="hidden px-5 py-2.5 md:inline-flex">Explore</NeonButton>
        <button onClick={() => setOpen((o) => !o)} className="glass rounded-lg p-2.5 md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden md:hidden">
            <ul className="mx-5 mt-3 flex border border-border bg-card/95 backdrop-blur-xl flex-col gap-1 rounded-2xl p-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-display text-sm tracking-widest hover:bg-muted hover:text-cyan">{n.label}</a>
                </li>
              ))}
              <li className="pt-2" onClick={() => setOpen(false)}><NeonButton href="#technology" className="w-full">Explore</NeonButton></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
