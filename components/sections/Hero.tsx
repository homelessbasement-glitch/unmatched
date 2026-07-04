"use client";

import { Suspense, useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import dynamic from "next/dynamic";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowRight, ChevronDown } from "lucide-react";

// Lazy-load 3D scene — avoids SSR issues
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-48 h-48 rounded-full bg-violet-600/10 animate-pulse" />
    </div>
  ),
});

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 1.0 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative h-[100dvh] min-h-[640px] flex items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* ── 3D Background Scene ── */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* ── Radial vignette ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 20%, #080809 100%)",
        }}
      />

      {/* ── Content ── */}
      <motion.div
        className="container relative z-10 pt-36"
        style={{ y: textY, opacity }}
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-violet-400 uppercase border border-violet-500/30 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Web Design &amp; Development Studio
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.95] tracking-tight max-w-4xl"
        >
          <span className="text-white block">We build digital</span>
          <span className="text-gradient block">experiences that</span>
          <span className="text-white block">refuse to be ignored.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 text-base md:text-lg text-zinc-400 max-w-lg leading-relaxed"
        >
          Unmatched crafts premium websites and web applications for ambitious
          brands — from concept through launch and beyond.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            className="btn btn-primary glow-accent text-sm font-semibold hover:opacity-90 transition-opacity"
            onClick={() => handleScroll("#contact")}
          >
            Book a Free Consult
            <ArrowRight size={16} className="ml-1" />
          </MagneticButton>

          <MagneticButton
            className="btn btn-ghost text-sm font-medium"
            onClick={() => handleScroll("#work")}
          >
            See Our Work
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.button
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 cursor-none"
        onClick={() => handleScroll("#clients")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        aria-label="Scroll down"
      >
        <span className="text-xs text-zinc-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-zinc-600" />
        </motion.div>
      </motion.button>
    </section>
  );
}
