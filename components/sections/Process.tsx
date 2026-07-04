"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const steps = [
  { num: "01", title: "Discover", desc: "We dive deep into your business goals, audience, and market landscape." },
  { num: "02", title: "Design",   desc: "Crafting intuitive UX and stunning UI that aligns with your brand." },
  { num: "03", title: "Build",    desc: "Engineering robust, performant code using modern tech stacks." },
  { num: "04", title: "Launch",   desc: "Rigorous testing, deployment, and ongoing optimization." },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"]
  });

  // For the SVG line drawing
  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <section id="process" ref={sectionRef} className="section bg-[#0c0c0f] border-y border-white/5 relative overflow-hidden">
      <div className="container relative z-10">
        <div className="mb-16 md:mb-24 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">How We Work</h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">A streamlined, transparent process designed to deliver exceptional results without the typical agency bloat.</p>
        </div>

        <div className="relative" ref={lineRef}>
          {/* Desktop SVG connecting line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] z-0">
            <svg width="100%" height="100%" preserveAspectRatio="none">
              <line x1="0" y1="1" x2="100%" y2="1" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="6 6" />
              <motion.line 
                x1="0" y1="1" x2="100%" y2="1" 
                stroke="#8b5cf6" strokeWidth="2" 
                style={{ pathLength }} 
                className="drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]"
              />
            </svg>
          </div>

          <div className="grid md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {steps.map((step, i) => (
              <ProcessStep key={step.num} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, index }: { step: any, index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
      className="flex flex-col md:items-center md:text-center group"
    >
      <div className="w-24 h-24 rounded-full bg-[#141418] border border-white/10 flex items-center justify-center mb-6 relative group-hover:border-violet-500/50 transition-colors">
        <span className="font-display text-3xl font-bold text-violet-400">{step.num}</span>
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <h3 className="text-xl font-display font-semibold mb-3">{step.title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed">{step.desc}</p>
    </motion.div>
  );
}
