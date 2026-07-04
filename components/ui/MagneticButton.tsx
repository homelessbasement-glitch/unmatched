"use client";

import { useRef, useCallback } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  as?: "button" | "a";
  type?: "button" | "submit";
}

export default function MagneticButton({
  children,
  className = "",
  strength = 0.35,
  onClick,
  href,
  as: Tag = "button",
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);

  const x = useSpring(0, { stiffness: 200, damping: 18 });
  const y = useSpring(0, { stiffness: 200, damping: 18 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      x.set((e.clientX - cx) * strength);
      y.set((e.clientY - cy) * strength);
    },
    [strength, x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const props = {
    ref: ref as React.RefObject<HTMLButtonElement & HTMLAnchorElement>,
    style: { x, y },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    className,
    onClick,
    ...(Tag === "a" ? { href } : { type }),
  };

  return (
    <motion.button
      {...(props as object)}
      className={className}
      onClick={onClick}
      onMouseMove={handleMouseMove as (e: React.MouseEvent<HTMLButtonElement>) => void}
      onMouseLeave={handleMouseLeave}
      type={type}
    >
      {children}
    </motion.button>
  );
}
