"use client";

import { motion, useReducedMotion } from "framer-motion";

import { EASE } from "@/lib/motion";
import { hero } from "@/lib/welfare-data";

import { HeroActions } from "./hero-actions";
import { HeroBackground } from "./hero-background";
import { HeroBreadcrumb } from "./hero-breadcrumb";
import { HeroScrollCue } from "./hero-scroll-cue";
import { HeroTitle } from "./hero-title";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-[#101914] pt-28 sm:min-h-[580px] lg:min-h-[640px]">
      <HeroBackground />
      <motion.div
        initial={reduce ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: reduce ? 0 : 0.9, delay: 0.2, ease: EASE }}
        className="absolute left-0 top-0 h-full w-[3px] origin-top bg-[#8A1538]"
      />

      <div className="container-pigeon relative z-10 w-full pb-24 pt-16 sm:pb-28 lg:pb-32">
        <HeroBreadcrumb />
        <HeroTitle />

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          className="mt-6 max-w-xl text-base leading-8 text-[#F5F2EC]/80 sm:text-lg"
        >
          {hero.subhead}
        </motion.p>

        <HeroActions />
        <HeroScrollCue />
      </div>
    </section>
  );
}
