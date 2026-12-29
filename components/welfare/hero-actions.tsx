"use client";

import { motion, useReducedMotion } from "framer-motion";

import { SiteLink } from "@/components/site/site-button";
import { EASE } from "@/lib/motion";
import { hero } from "@/lib/welfare-data";

export function HeroActions() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
      className="mt-9 flex flex-wrap gap-3"
    >
      <SiteLink href={hero.primary.href} tone="primary" icon="arrow">
        {hero.primary.label}
      </SiteLink>
      <SiteLink href={hero.secondary.href} tone="outline" icon="arrow">
        {hero.secondary.label}
      </SiteLink>
    </motion.div>
  );
}
