'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, MoveUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface CounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

/* PIGEON ANIMATED COUNTER */

export function AnimatedCounter({
  value,
  suffix = "",
  className = "",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-50px",
  });
  const reduceMotion = useReducedMotion();

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion || value === 0) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 1600;

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setDisplay(Math.floor(eased * value));

      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(raf);
  }, [isInView, value, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────────────────────
   PIGEON SCROLL REVEAL
───────────────────────────────────────────── */

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 1 }
          : { opacity: 0, y }
      }
      whileInView={
        reduceMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0 }
      }
      viewport={{ once: true, margin: '-70px' }}
      transition={{
        duration: reduceMotion ? 0 : 0.75,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   PIGEON EDITORIAL PAGE HEADER
───────────────────────────────────────────── */


interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  bgImage?: string;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumb,
  bgImage,
}: PageHeaderProps) {
  const reduceMotion = useReducedMotion();
  const titleLines = title.split("\n");

  const backgroundSrc = bgImage?.trim() || "";

  // Automatically detect video file formats.
  // Supports URLs containing query parameters.
  const isVideo = /\.(mp4|webm|ogg|ogv|mov|m4v)(?:[?#].*)?$/i.test(
    backgroundSrc
  );

  return (
    <section className="group relative isolate flex min-h-[500px] items-end overflow-hidden bg-[#101914] pt-28 sm:min-h-[560px] lg:min-h-[620px]">

      {/* IMAGE OR VIDEO BACKGROUND */}
      {backgroundSrc && (
        <motion.div
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 -z-20"
        >
          {isVideo ? (
            <video
              key={backgroundSrc}
              src={backgroundSrc}
              autoPlay={!reduceMotion}
              muted
              loop={!reduceMotion}
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="pointer-events-none h-full w-full object-cover"
            />
          ) : (
            <img
              key={backgroundSrc}
              src={backgroundSrc}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          )}
        </motion.div>
      )}

      {/* BACKGROUND OVERLAYS
          Reduce opacity here to make the image/video brighter. */}

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#101914]/50" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#101914]/45 via-[#101914]/25 to-[#101914]/15" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#101914]/50 via-transparent to-[#101914]/20" />

      {/* BURGUNDY EDGE ACCENT */}

      <motion.div
        initial={reduceMotion ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.9,
          delay: reduceMotion ? 0 : 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute left-0 top-0 h-full w-[3px] origin-top bg-[#8A1538]"
      />

      {/* CONTENT */}

      <div className="container-pigeon relative z-10 w-full pb-16 pt-16 sm:pb-20 lg:pb-24">
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 24 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* BREADCRUMB */}

          {breadcrumb && (
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-xs"
            >
              <a
                href="/"
                className="text-[#F5F2EC]/50 transition-colors hover:text-white"
              >
                Home
              </a>

              <span className="text-[#8A1538]">/</span>

              <span
                aria-current="page"
                className="text-[#F5F2EC]"
              >
                {breadcrumb}
              </span>
            </nav>
          )}

          {/* MAIN HEADING */}

          <h1 className="max-w-5xl text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[#F5F2EC] sm:text-6xl md:text-7xl lg:text-[88px]">
            {titleLines.map((line, index) => (
              <motion.span
                key={`${line}-${index}`}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 24 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion
                    ? 0
                    : 0.18 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                {line}
              </motion.span>
            ))}
          </h1>

          {/* SUBTITLE */}

          {subtitle && (
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 flex max-w-2xl items-start gap-4 sm:mt-9"
            >
              <span className="mt-1 h-12 w-[2px] shrink-0 bg-[#8A1538]" />

              <p className="max-w-xl text-sm leading-7 text-[#F5F2EC]/75 sm:text-base sm:leading-8 lg:text-lg">
                {subtitle}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* BOTTOM BORDER */}

      <div className="absolute bottom-0 left-0 h-px w-full bg-white/15" />
    </section>
  );
}
