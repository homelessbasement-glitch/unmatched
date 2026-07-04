"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const dotX   = useMotionValue(0);
  const dotY   = useMotionValue(0);
  const ringX  = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const ringY  = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const ringScale = useSpring(1, { stiffness: 200, damping: 20 });

  // Track raw dot positions separately for spring source
  const rawX = useRef(0);
  const rawY = useRef(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      rawX.current = e.clientX;
      rawY.current = e.clientY;
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const handleEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [data-cursor-hover]")
      ) {
        ringScale.set(2.2);
      }
    };
    const handleLeave = () => ringScale.set(1);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleEnter);
    document.addEventListener("mouseout",  handleLeave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleEnter);
      document.removeEventListener("mouseout",  handleLeave);
    };
  }, [dotX, dotY, ringX, ringY, ringScale]);

  return (
    <>
      {/* Dot — instant */}
      <motion.div
        id="custom-cursor-dot"
        style={{ x: dotX, y: dotY }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-violet-400 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
      {/* Ring — spring lagged */}
      <motion.div
        id="custom-cursor-ring"
        style={{ x: ringX, y: ringY, scale: ringScale }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-violet-500/50 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
    </>
  );
}
