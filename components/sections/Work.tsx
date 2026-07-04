"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Project One — E-commerce Redesign",
    tags: ["Shopify", "UI/UX", "6 weeks"],
    // Using a placeholder div instead of image for the template
    color: "from-blue-900/40 to-indigo-900/40",
  },
  {
    title: "Project Two — FinTech Dashboard",
    tags: ["React", "Dashboard", "System Design"],
    color: "from-emerald-900/40 to-teal-900/40",
  },
  {
    title: "Project Three — SaaS Marketing Site",
    tags: ["Next.js", "Framer Motion", "3D"],
    color: "from-orange-900/40 to-rose-900/40",
  },
];

export default function Work() {
  return (
    <section id="work" className="section bg-[#080809]">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">Selected Work</h2>
            <p className="text-lg text-zinc-400">Recent projects where we turned complex problems into elegant, high-performing digital experiences.</p>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors cursor-none group">
            View All Projects
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden bg-[#101014] border border-white/5 cursor-none aspect-[4/5] sm:aspect-auto sm:h-[480px]"
            >
              {/* Placeholder image background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} group-hover:scale-105 transition-transform duration-700 ease-out`} />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 text-white backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-white mb-2">{project.title}</h3>
                  <div className="inline-flex items-center gap-2 text-sm text-violet-300 mt-2">
                    View Case Study <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <button className="md:hidden mt-8 w-full inline-flex justify-center items-center gap-2 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors cursor-none">
          View All Projects
          <ArrowUpRight size={16} />
        </button>
      </div>
    </section>
  );
}
