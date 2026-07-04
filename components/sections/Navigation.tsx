"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const navLinks = [
  { label: "Work",     href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process",  href: "#process" },
  { label: "About",    href: "#about" },
  { label: "Contact",  href: "#contact" },
];

export default function Navigation() {
  const { scrollY } = useScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [threshold, setThreshold] = useState(350);

  // Set threshold to 35% of viewport height on mount
  useEffect(() => {
    setThreshold(window.innerHeight * 0.35);
  }, []);

  // Background + content fade: invisible before threshold, fully visible 80px after
  const navOpacity = useTransform(scrollY, [threshold, threshold + 80], [0, 1]);
  const bgOpacity = useTransform(scrollY, [threshold, threshold + 80], [0, 1]);

  // Disable pointer events while invisible
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const unsub = scrollY.on("change", v => setVisible(v > threshold));
    return () => unsub();
  }, [scrollY, threshold]);

  const handleScroll = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        style={{ opacity: navOpacity, pointerEvents: visible ? "auto" : "none" }}
      >
        {/* Background blur layer */}
        <motion.div
          className="absolute inset-0 border-b border-white/5 backdrop-blur-md bg-[#080809]"
          style={{ opacity: bgOpacity }}
        />

        <nav className="container mx-auto px-6 relative flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.a
            href="/"
            className="font-display text-xl md:text-2xl font-bold tracking-tight text-white z-10"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            Unmatched
          </motion.a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <button
                  onClick={() => handleScroll(href)}
                  className="text-sm text-zinc-400 hover:text-white transition-colors duration-200 relative group cursor-none"
                >
                  {label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-violet-500 group-hover:w-full transition-all duration-300" />
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:block">
            <MagneticButton
              className="btn btn-primary text-sm font-semibold glow-accent hover:opacity-90 transition-opacity"
              onClick={() => handleScroll("#contact")}
            >
              Start a Project
            </MagneticButton>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden text-zinc-300 hover:text-white z-10 cursor-none"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 z-40 bg-[#0d0d10] border-b border-white/5 px-6 py-6 md:hidden"
          >
            <ul className="flex flex-col gap-6">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <button
                    onClick={() => handleScroll(href)}
                    className="text-lg text-zinc-300 hover:text-white transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handleScroll("#contact")}
                  className="btn btn-primary w-full justify-center mt-2"
                >
                  Start a Project
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
