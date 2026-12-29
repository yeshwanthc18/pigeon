"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { EASE } from "@/lib/motion";

export function HeroBreadcrumb() {
  const reduce = useReducedMotion();

  return (
    <motion.nav
      aria-label="Breadcrumb"
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="mb-8 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-xs"
    >
      <Link href="/" className="text-[#F5F2EC]/55 transition-colors hover:text-white">
        Home
      </Link>
      <span className="text-[#8A1538]">/</span>
      <span aria-current="page" className="text-[#F5F2EC]">
        Workers&apos; Welfare
      </span>
    </motion.nav>
  );
}
