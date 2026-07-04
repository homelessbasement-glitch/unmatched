"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { MonitorSmartphone, Code2, Sparkles, Wrench } from "lucide-react";
import { useTilt } from "@/hooks/useTilt";

const services = [
  {
    icon: <MonitorSmartphone size={32} className="text-violet-400" />,
    title: "Web Design (UI/UX)",
    desc: "Strategic, user-centric interfaces designed to convert. We blend aesthetics with psychology to create unmatched user experiences.",
  },
  {
    icon: <Code2 size={32} className="text-violet-400" />,
    title: "Web Development",
    desc: "Performant, scalable architectures using Next.js and React. We write clean code that stands the test of time.",
  },
  {
    icon: <Sparkles size={32} className="text-violet-400" />,
    title: "Brand & Identity",
    desc: "More than just a logo. We craft cohesive visual systems that position your brand as an industry leader.",
  },
  {
    icon: <Wrench size={32} className="text-violet-400" />,
    title: "Ongoing Support",
    desc: "Launch is just the beginning. We provide continuous iteration, performance monitoring, and technical maintenance.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] } },
};

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltStyle = useTilt(cardRef, { strength: 8 });

  return (
    <motion.div variants={cardVariants}>
      <div 
        ref={cardRef}
        style={tiltStyle}
        className="tilt-card h-full p-8 rounded-2xl bg-[#101014] border border-white/5 hover:border-violet-500/30 transition-colors group"
      >
        <div className="mb-6 p-4 inline-flex rounded-xl bg-violet-500/10 group-hover:bg-violet-500/20 transition-colors">
          {service.icon}
        </div>
        <h3 className="text-2xl font-display font-semibold mb-3">{service.title}</h3>
        <p className="text-zinc-400 leading-relaxed mb-6">{service.desc}</p>
        
        <a href="#contact" className="inline-flex items-center text-sm font-medium text-violet-400 hover:text-violet-300 group-hover:underline underline-offset-4 cursor-none">
          Learn more
        </a>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section bg-[#080809]">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">
            Capabilities
          </h2>
          <p className="text-lg text-zinc-400">
            A full-stack approach to digital products. We don't just design pictures; we engineer solutions.
          </p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          {services.map((svc, i) => (
            <ServiceCard key={i} service={svc} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
