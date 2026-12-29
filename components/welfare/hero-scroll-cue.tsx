"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroScrollCue() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.9 }}
      className="mt-14 flex items-center justify-between gap-6 pt-5"
    >
      <a
        href="#labour-law"
        className="group inline-flex items-center gap-3 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5F2EC]/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A9BC]"
      >
        <span
          aria-hidden
          className="flex h-9 w-5 items-start justify-center rounded-full border border-[#F5F2EC]/35 p-1 transition-colors group-hover:border-[#F5F2EC]/70"
        >
          <motion.span
            animate={reduce ? undefined : { y: [0, 11, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-[#E5A9BC]"
          />
        </span>
        Scroll the standard
      </a>

  
    </motion.div>
  );
}
