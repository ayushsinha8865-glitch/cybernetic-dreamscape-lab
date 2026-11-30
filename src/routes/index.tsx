import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { useEffect, type MouseEvent } from "react";
import { Navbar } from "@/components/cybernex/Navbar";
import { Hero } from "@/components/cybernex/Hero";
import { Technology } from "@/components/cybernex/Technology";
import { Interface } from "@/components/cybernex/Interface";
import { Evolution } from "@/components/cybernex/Evolution";
import { About } from "@/components/cybernex/About";
import { CallToAction } from "@/components/cybernex/CallToAction";
import { Footer } from "@/components/cybernex/Footer";
import hero from "@/assets/cyborg-hero-1024.webp";
import heroSmall from "@/assets/cyborg-hero-480.webp";
import heroMedium from "@/assets/cyborg-hero-768.webp";

const TITLE = "CYBERNEX — Beyond Human Intelligence";
const DESC = "Where humanity meets technology. Discover the next evolution of intelligent existence.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "CYBERNEX" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: hero, imageSrcSet: `${heroSmall} 480w, ${heroMedium} 768w, ${hero} 1024w`, imageSizes: "(min-width: 768px) 400px, (min-width: 480px) 384px, calc(100vw - 40px)" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    const scrollToHash = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
      }
    };
    const frame = requestAnimationFrame(scrollToHash);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  const navigateSection = (event: MouseEvent<HTMLDivElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    const href = anchor?.getAttribute("href");
    if (!href) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    window.history.replaceState(window.history.state, "", href);
    requestAnimationFrame(() => {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-hidden" onClickCapture={navigateSection}>
        <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
        <Navbar />
        <main>
          <Hero />
          <Technology />
          <Interface />
          <Evolution />
          <About />
          <CallToAction />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
