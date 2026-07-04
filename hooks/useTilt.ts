import { useState, useEffect } from "react";

export function useTilt<T extends HTMLElement>(ref: React.RefObject<T | null>, config = { strength: 10 }) {
  const [style, setStyle] = useState({});

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Only apply on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const multiplierX = (config.strength / rect.width) * 2;
      const multiplierY = (config.strength / rect.height) * 2;
      
      const rotateY = (x - rect.width / 2) * multiplierX;
      const rotateX = -(y - rect.height / 2) * multiplierY;

      setStyle({
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.1s ease-out",
      });
    };

    const handleMouseLeave = () => {
      setStyle({
        transform: `perspective(1000px) rotateX(0deg) rotateY(0deg)`,
        transition: "transform 0.5s ease-out",
      });
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref, config.strength]);

  return style;
}
