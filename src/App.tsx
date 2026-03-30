/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, Suspense, lazy } from "react";
import { Canvas } from "@react-three/fiber";
import { AnimatePresence } from "motion/react";
import { Hero, Features, Marquee, Projects, Contact } from "./components/Hero";
import { Cursor } from "./components/Cursor";
import { Loader } from "./components/Loader";
import { SmoothScroll } from "./components/SmoothScroll";

const Experience = lazy(() =>
  import("./components/Experience").then((module) => ({
    default: module.Experience,
  })),
);

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative bg-bg min-h-screen selection:bg-accent selection:text-black">
      <div className="noise-overlay" />
      <div className="grid-lines" />
      <SmoothScroll />
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Cursor />

      <div className="canvas-container">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <Experience />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10">
        <Hero />
        <Marquee />
        <Features />
        <Projects />

        <section className="py-24 md:py-48 px-4 md:px-6 border-t border-black">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-24">
            <h2 className="font-display text-[15vw] md:text-[10vw] leading-[0.8] uppercase max-w-2xl">
              PUSHING <br /> THE LIMITS
            </h2>
            <div className="max-w-md">
              <p className="font-mono text-[10px] md:text-xs uppercase leading-relaxed mb-8 md:mb-12">
                We don't just build websites. We build digital artifacts that
                challenge the status quo of user experience. Our tools are code,
                light, and motion.
              </p>
              <button className="w-full md:w-auto px-12 py-6 bg-black text-white font-mono text-[10px] uppercase tracking-widest hover:bg-accent hover:text-black transition-colors">
                Start Project _
              </button>
            </div>
          </div>
        </section>

        <Contact />

        <footer className="py-8 md:py-12 px-4 md:px-6 border-t border-black flex flex-col md:flex-row justify-between items-center gap-8 font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-center md:text-left bg-black text-white">
          <div>© 2026 AXON STUDIO / ALL RIGHTS RESERVED</div>
          <div className="flex gap-8 md:gap-12">
            <a href="#" className="hover:text-accent transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Behance
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
