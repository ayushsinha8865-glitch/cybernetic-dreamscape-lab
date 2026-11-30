import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/cybernex/Navbar";
import { Hero } from "@/components/cybernex/Hero";
import { Technology } from "@/components/cybernex/Technology";
import { Interface } from "@/components/cybernex/Interface";
import { Evolution } from "@/components/cybernex/Evolution";
import { About } from "@/components/cybernex/About";
import { CallToAction } from "@/components/cybernex/CallToAction";
import { Footer } from "@/components/cybernex/Footer";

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
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-hidden">
        <a href="#technology" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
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
