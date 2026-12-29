"use client";

import { motion, useReducedMotion } from "framer-motion";

import { EASE } from "@/lib/motion";
import type { FifaBar } from "@/lib/welfare-data";

type RisingBarProps = {
  bar: FifaBar;
  index: number;
  active: boolean;
  onSelect: () => void;
};

export function RisingBar({ bar, index, active, onSelect }: RisingBarProps) {
  const reduce = useReducedMotion();
  const height = `${bar.value * 0.72}%`;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className="group flex h-full flex-1 flex-col justify-end rounded-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]"
    >
      <motion.span
        initial={reduce ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.6, delay: 0.35 + index * 0.25 }}
        className={`mb-2 block font-display text-3xl font-medium tracking-[-0.04em] transition-colors duration-300 sm:text-4xl ${
          active ? "text-[#8A1538]" : "text-[#101914]/45 group-hover:text-[#101914]/70"
        }`}
      >
        {bar.label}
      </motion.span>
      <motion.span
        initial={reduce ? false : { height: 0 }}
        whileInView={{ height }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.2, delay: index * 0.25, ease: EASE }}
        style={reduce ? { height } : undefined}
        className={`block w-full rounded-t-[14px] transition-colors duration-500 ${
          active ? "bg-[#8A1538]" : "bg-[#101914]/15 group-hover:bg-[#101914]/25"
        }`}
      />
    </button>
  );
}
