import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, NeonButton } from "./shared";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "glass border-x-0 border-t-0 py-3" : "py-5"}`}>
      <nav className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 sm:px-8 lg:flex lg:justify-between" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="relative inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-cyan after:absolute after:inset-x-4 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform hover:after:scale-x-100">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <NeonButton href="#technology" className="hidden px-5 py-2.5 lg:inline-flex">Explore</NeonButton>
        <Button ref={toggleRef} variant="ghost" size="icon" onClick={() => setOpen((o) => !o)} className="glass min-h-11 min-w-11 shrink-0 rounded-lg lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="max-h-[calc(100dvh-5rem)] overflow-y-auto lg:hidden">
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
