"use client";

import { motion, useReducedMotion } from "framer-motion";

import { EASE } from "@/lib/motion";
import { hero } from "@/lib/welfare-data";

export function HeroTitle() {
  const reduce = useReducedMotion();
  const lines = hero.title.split("\n");

  return (
    <h1 className="max-w-4xl text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[#F5F2EC] sm:text-6xl md:text-7xl lg:text-[84px]">
      {lines.map((line, index) => (
        <motion.span
          key={line}
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 + index * 0.12, ease: EASE }}
          className="block"
        >
          {line}
        </motion.span>
      ))}
    </h1>
  );
}
