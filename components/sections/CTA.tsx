"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function CTA() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <section id="contact" className="section bg-[#080809]">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/2">
            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-[0.95] mb-6">
              Let's build<br />
              <span className="text-violet-400">something unmatched.</span>
            </h2>
            <p className="text-xl text-zinc-400 mb-8 max-w-md">
              Ready to elevate your digital presence? Fill out the form or email us directly at <a href="mailto:homelessbasement@gmail.com" className="text-white hover:text-violet-400 transition-colors underline underline-offset-4 cursor-none">homelessbasement@gmail.com</a>.
            </p>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-[#101014] p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center h-full min-h-[400px]"
                  >
                    <div className="w-20 h-20 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center mb-6">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-display font-semibold mb-2">Message Received</h3>
                    <p className="text-zinc-400 max-w-sm">Thanks for reaching out. We'll get back to you within 24 hours to schedule a consultation.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    // TODO: Wire to real backend (e.g., Formspree)
                    // action="https://formspree.io/f/YOUR_FORM_ID" method="POST"
                    className="flex flex-col gap-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-sm font-medium text-zinc-400">Name</label>
                        <input required type="text" id="name" name="name" className="bg-[#1a1a1f] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors cursor-none" placeholder="John Doe" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium text-zinc-400">Email</label>
                        <input required type="email" id="email" name="email" className="bg-[#1a1a1f] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors cursor-none" placeholder="john@company.com" />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="project" className="text-sm font-medium text-zinc-400">Project Type</label>
                        <select id="project" name="project" className="bg-[#1a1a1f] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors cursor-none appearance-none">
                          <option>Web Design</option>
                          <option>Web Development</option>
                          <option>Brand Identity</option>
                          <option>Full Package</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="budget" className="text-sm font-medium text-zinc-400">Budget Range</label>
                        <select id="budget" name="budget" className="bg-[#1a1a1f] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors cursor-none appearance-none">
                          <option>₹40k - ₹80k</option>
                          <option>₹80k - ₹2L</option>
                          <option>₹2L - ₹4L</option>
                          <option>₹4L+</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-sm font-medium text-zinc-400">Message</label>
                      <textarea required id="message" name="message" rows={4} className="bg-[#1a1a1f] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors cursor-none resize-none" placeholder="Tell us about your project goals..."></textarea>
                    </div>

                    <MagneticButton
                      type="submit"
                      className="btn btn-primary w-full py-4 mt-2 glow-accent text-base"
                    >
                      {status === "submitting" ? "Sending..." : "Send Message"}
                    </MagneticButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
