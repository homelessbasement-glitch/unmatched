"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

// TODO: Replace with real client testimonials once available — do not launch with placeholder text
const testimonials = [
  {
    quote: "[Placeholder quote — replace with real client feedback. Example: 'Unmatched delivered beyond our expectations. The new site increased our conversion rate by 40% in the first month.']",
    name: "[Client Name]",
    role: "[Role], [Company Name], Chennai"
  },
  {
    quote: "[Placeholder quote — replace with real client feedback. Example: 'Their design-first approach and technical execution are truly top-tier. A rare combination to find in a single studio.']",
    name: "[Client Name]",
    role: "[Role], [Company Name], Chennai"
  },
  {
    quote: "[Placeholder quote — replace with real client feedback. Example: 'Fast, communicative, and insanely talented. Unmatched is our go-to partner for anything web related.']",
    name: "[Client Name]",
    role: "[Role], [Company Name], Chennai"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      z: 0,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section className="section bg-[#0c0c0f] border-t border-white/5 overflow-hidden">
      <div className="container max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <Quote size={48} className="text-violet-500/20 mb-8" />
          
          <div className="relative h-[300px] md:h-[220px] w-full flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                className="absolute w-full px-4"
              >
                <p className="text-xl md:text-3xl font-display leading-snug text-zinc-200 mb-8">
                  "{testimonials[currentIndex].quote}"
                </p>
                <div className="flex flex-col items-center gap-1">
                  <span className="font-semibold text-white">{testimonials[currentIndex].name}</span>
                  <span className="text-sm text-violet-400">{testimonials[currentIndex].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4 mt-8">
            <button 
              onClick={() => paginate(-1)}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 transition-all cursor-none"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-none ${
                    idx === currentIndex ? "w-8 bg-violet-500" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button 
              onClick={() => paginate(1)}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 transition-all cursor-none"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
