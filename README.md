# CYBERNEX — Beyond Human Intelligence

A premium, cyborg-themed landing page built for the **Techfest Campus Ambassador Program — Web Development Task 1: Cyborg-Themed Landing Page Development**.

CYBERNEX is a fictional brand imagining responsible human-machine collaboration, presented through a cinematic, cyberpunk-inspired interface.

## Features
- Glassmorphic navigation with custom logo, smooth-scroll links and a responsive mobile menu
- Hero with an original AI-generated cyborg portrait, floating particles, scanning beam and holographic HUD chips
- Advanced Technology cards (Neural Intelligence, Cybernetic Integration, Adaptive Learning, Human-Machine Interface) with hover animations
- Interactive holographic dashboard with an animated neural network, live waveform and status meters — clearly labelled as simulated concept data
- Scroll-driven Evolution timeline with a progress beam
- Split-screen About section with parallax imagery
- Call to action and footer with credits
- Scroll-reveal and parallax animations that respect `prefers-reduced-motion`
- Fully responsive (mobile, tablet, desktop), accessible contrast, skip link and keyboard focus styles

## Tech stack
- React 19 + TypeScript (TanStack Start / Vite)
- Tailwind CSS v4
- Framer Motion
- Lucide React icons
- Fonts: Orbitron (headings), Space Grotesk (body)

## Getting started
Requires Node.js 18+ (or Bun).

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```
Open http://localhost:8080. Build for production with `npm run build`.

## Project structure
```
src/
  assets/                 Original cyborg imagery
  components/cybernex/    Page sections (Navbar, Hero, Technology, Interface, Evolution, About, CallToAction, Footer)
  routes/index.tsx        Landing page
  styles.css              Design tokens, utilities and animations
```

## Credits
Developed by **Ayush Sinha** · Techfest Campus Ambassador Program — Web Development Task 1 · © 2026
