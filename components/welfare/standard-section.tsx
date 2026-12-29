"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

import { Reveal } from "@/components/site/animated";
import { standard } from "@/lib/welfare-data";

type WordProps = {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduce: boolean;
};

function Word({ word, progress, range, reduce }: WordProps) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return (
    <motion.span style={reduce ? undefined : { opacity }} className="mr-[0.24em] inline-block">
      {word}
    </motion.span>
  );
}

export function StandardSection() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.6"],
  });
  const words = standard.title.split(" ");

  return (
    <section
      ref={ref}
      id={standard.id}
      className="relative mt-24 scroll-mt-20 overflow-hidden bg-[#8A1538] py-20 text-white md:mt-32 md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 aspect-square w-[min(80vw,720px)] -translate-y-1/2 rounded-full border border-white/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-4 top-1/2 aspect-square w-[min(60vw,520px)] -translate-y-1/2 rounded-full border border-white/10"
      />
      <div className="container-pigeon relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <h2
          aria-label={standard.title}
          className="font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.05em]"
        >
          {words.map((word, index) => (
            <Word
              key={`${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              range={[index / words.length, (index + 1) / words.length]}
              reduce={Boolean(reduce)}
            />
          ))}
        </h2>
        <Reveal delay={0.08}>
          <div className="flex flex-col gap-5 text-base leading-8 text-white/85 sm:text-lg">
            {standard.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
