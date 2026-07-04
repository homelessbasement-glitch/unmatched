"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const tiers = [
  {
    name: "Starter",
    desc: "For early-stage startups needing a premium landing page to validate their idea.",
    features: ["1-2 Page Landing Site", "Custom UI/UX Design", "Responsive Development", "Basic SEO Setup", "1 Week Delivery"],
    popular: false
  },
  {
    name: "Growth",
    desc: "Complete web presence for growing companies that need to stand out and convert.",
    features: ["Up to 8 Pages", "Advanced Animations (Framer Motion)", "CMS Integration", "Technical SEO", "3-4 Weeks Delivery"],
    popular: true
  },
  {
    name: "Custom",
    desc: "Complex web applications and custom systems for established enterprises.",
    features: ["Unlimited Pages", "Custom 3D / WebGL", "Full-Stack Web App", "Custom Backend", "Timeline: Variable"],
    popular: false
  }
];

export default function Pricing() {
  const handleScroll = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="section bg-[#0a0a0c] border-y border-white/5">
      <div className="container">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-4">Simple, Scalable Packages</h2>
          <p className="text-lg text-zinc-400">We don't believe in one-size-fits-all pricing, but we do believe in transparent starting points.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative flex flex-col p-8 rounded-3xl border ${
                tier.popular 
                  ? "border-violet-500/50 bg-[#120f1c] shadow-[0_0_40px_-10px_rgba(139,92,246,0.15)]" 
                  : "border-white/10 bg-[#101014]"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-violet-500 text-white text-xs font-bold tracking-widest uppercase rounded-full">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-display font-semibold mb-2">{tier.name}</h3>
              <p className="text-zinc-400 text-sm h-16">{tier.desc}</p>
              
              <div className="my-8 h-px bg-white/10" />
              
              <ul className="flex flex-col gap-4 mb-8 flex-1">
                {tier.features.map(feat => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Check size={18} className="text-violet-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              
              <MagneticButton 
                onClick={handleScroll}
                className={`w-full py-3 rounded-full font-medium transition-colors cursor-none ${
                  tier.popular 
                    ? "bg-violet-600 hover:bg-violet-500 text-white" 
                    : "bg-white/5 hover:bg-white/10 text-white"
                }`}
              >
                Get a quote
              </MagneticButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
