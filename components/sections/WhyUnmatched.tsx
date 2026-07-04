"use client";

import { motion, Variants } from "framer-motion";
import { Zap, PaintBucket, Target } from "lucide-react";

const features = [
  {
    icon: <Zap size={24} className="text-violet-400" />,
    title: "Fast Turnaround",
    desc: "We don't do endless meetings. We execute rapidly, delivering high-quality iterations in days, not months."
  },
  {
    icon: <PaintBucket size={24} className="text-violet-400" />,
    title: "Design-First Approach",
    desc: "Aesthetics matter. We build products that are technically sound and visually stunning, setting your brand apart."
  },
  {
    icon: <Target size={24} className="text-violet-400" />,
    title: "Transparent Pricing",
    desc: "No hidden fees or unexpected retainers. Clear deliverables mapped to predictable budgets from day one."
  }
];

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function WhyUnmatched() {
  return (
    <section id="about" className="section bg-[#080809]">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-4">Why Unmatched?</h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">We bridge the gap between creative agencies and technical development shops.</p>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 lg:gap-12"
        >
          {features.map((feature, i) => (
            <motion.div key={i} variants={itemVariants} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-violet-500/10 group-hover:border-violet-500/30 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
