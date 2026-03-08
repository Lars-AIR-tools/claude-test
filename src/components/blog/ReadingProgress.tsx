"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";

export default function ReadingProgress() {
  const width = useMotionValue("0%");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      width.set(`${pct}%`);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [width]);

  if (prefersReducedMotion) {
    return (
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-white/10">
        <motion.div className="h-full bg-cyan-400" style={{ width }} />
      </div>
    );
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-white/10">
      <motion.div className="h-full bg-cyan-400" style={{ width }} />
    </div>
  );
}
