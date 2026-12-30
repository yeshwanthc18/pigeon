"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type HeroProps = {
  heroImage: string;
};

const EASE = [0.16, 1, 0.3, 1] as const;

const stats = [
  { from: 1990, to: 2004, label: "Built in Qatar since", plain: true },
  { from: 0, to: 3000, suffix: "+", label: "People on our team" },
  { from: 0, to: 7, label: "Service lines, one contract" },
];

/** A number that counts up as the page scrolls. */
function ScrollStat({
  stat,
  progress,
}: {
  stat: (typeof stats)[number];
  progress: MotionValue<number>;
}) {
  const text = useTransform(progress, [0.5, 0.85], [stat.from, stat.to], {
    clamp: true,
  });
  const label = useTransform(text, (v) => {
    const n = Math.round(v);
    return `${stat.plain ? n : n.toLocaleString("en-US")}${stat.suffix ?? ""}`;
  });

  return (
    <div>
      <motion.p className="text-4xl font-medium tracking-[-0.04em] text-white tabular-nums md:text-5xl">
        {label}
      </motion.p>
      <p className="mt-2 text-xs text-white/60 md:text-sm">{stat.label}</p>
    </div>
  );
}

/** One headline line that slides up from behind a mask on load. */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero({ heroImage }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  /* Phase 1 — the video pulls back into a framed card */
  const top = useTransform(p, [0, 0.45], [0, 11]);
  const side = useTransform(p, [0, 0.45], [0, 4.5]);
  const radius = useTransform(p, [0, 0.45], [0, 32]);
  const clipPath = useMotionTemplate`inset(${top}% ${side}% ${top}% ${side}% round ${radius}px)`;
  const videoScale = useTransform(p, [0, 0.6], [1.14, 1]);
  const shade = useTransform(p, [0, 0.5], [0.55, 0.3]);

  /* Phase 1 — headline lifts away */
  const contentY = useTransform(p, [0, 0.4], ["0px", "-90px"]);
  const contentOpacity = useTransform(p, [0.12, 0.38], [1, 0]);
  const cueOpacity = useTransform(p, [0, 0.12], [1, 0]);

  /* Phase 2 — the facts arrive */
  const factsOpacity = useTransform(p, [0.42, 0.62], [0, 1]);
  const factsY = useTransform(p, [0.42, 0.62], ["48px", "0px"]);

  return (
    <section
      ref={ref}
      className="relative bg-[#07100C] text-white"
      style={{ height: reduce ? "auto" : "230vh" }}
    >
      <div className="sticky top-0 isolate flex h-screen min-h-[620px] items-center overflow-hidden">
        {/* Video frame */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 -z-20 overflow-hidden bg-[#0d1a14]"
          style={reduce ? undefined : { clipPath }}
        >
          <motion.div
            className="absolute inset-0"
            style={reduce ? undefined : { scale: videoScale }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={heroImage}
              className="h-full w-full object-cover object-center"
            >
              <source src="/videos/pigeon.mp4" type="video/mp4" />
            </video>
          </motion.div>

          {/* readability shade: strong on the left, light on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#07100C]/90 via-[#07100C]/50 to-transparent" />
          <motion.div
            className="absolute inset-0 bg-[#07100C]"
            style={reduce ? { opacity: 0.3 } : { opacity: shade }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#07100C]/85 to-transparent" />
        </motion.div>

        {/* Phase 1: headline */}
        <motion.div
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
          className="container-pigeon relative z-10 w-full pt-24"
        >
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-7 flex items-center gap-4 text-sm text-white/75"
          >
            <span className="h-[2px] w-9 bg-[#8A1538]" />
            Born and raised in Qatar, since 2004
          </motion.p>

          <h1 className="max-w-[1000px] text-[clamp(2.7rem,6.6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.055em]">
            <Line delay={0.1}>The right people</Line>
            <Line delay={0.22}>for every part of the job.</Line>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            className="mt-7 max-w-[560px] text-sm leading-7 text-white/75 md:text-base md:leading-8"
          >
            Civil construction, technical manpower, staffing, hospitality,
            events, facilities and security, from one company with more than
            3,000 people.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62, ease: EASE }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/contact"
              className="group inline-flex h-[54px] items-center rounded-lg justify-center gap-8 bg-[#8A1538] px-7 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#A52A4D] sm:px-8"
            >
              Request manpower
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/job-portal"
              className="group inline-flex h-[54px] items-center justify-center gap-8 border border-white/40 px-7 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white/10 sm:px-8"
            >
              Find a job
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Phase 2: statement + facts */}
        {!reduce && (
          <motion.div
            style={{ opacity: factsOpacity, y: factsY }}
            className="container-pigeon pointer-events-none absolute inset-x-0 bottom-0 z-10 pb-[16vh] md:pb-[18vh]"
          >
            <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
              <h2 className="max-w-xl text-3xl font-medium leading-[1.08] tracking-[-0.04em] md:text-5xl">
                One company. Every trade your project needs.
              </h2>

              <div className="grid grid-cols-3 gap-6 border-t border-white/25 pt-6">
                {stats.map((s) => (
                  <ScrollStat key={s.label} stat={s} progress={p} />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Scroll cue */}
        {!reduce && (
          <motion.div
            style={{ opacity: cueOpacity }}
            aria-hidden="true"
            className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-white/60"
          >
            Scroll
            <span className="relative h-10 w-px overflow-hidden bg-white/25">
              <motion.span
                className="absolute inset-x-0 top-0 h-4 bg-white"
                animate={{ y: ["-100%", "260%"] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </motion.div>
        )}

        {/* Progress accent */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#8A1538]"
          style={reduce ? { scaleX: 0.1 } : { scaleX: p }}
        />
      </div>
    </section>
  );
}