
"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Bird, ImageIcon } from "lucide-react";
import { milestones } from "@/lib/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;
const ANCHOR = 0.42;
const total = milestones.length;

type Milestone = (typeof milestones)[number];

type Point = {
  x: number;
  y: number;
};

type Layout = {
  width: number;
  height: number;
  compact: boolean;
  nodes: Point[];
  path: string;
};

function buildPath(points: Point[]) {
  if (!points.length) return "";

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const mid = (a.y + b.y) / 2;

    path += ` C ${a.x} ${mid}, ${b.x} ${mid}, ${b.x} ${b.y}`;
  }

  return path;
}

function Photo({
  item,
  failed,
  onError,
  reduced,
}: {
  item: Milestone;
  failed: string[];
  onError: (src: string) => void;
  reduced: boolean;
}) {
  const src = item.image?.trim();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="relative isolate aspect-[2/1] w-full overflow-hidden rounded-2xl bg-white/70 shadow-[0_24px_55px_-35px_rgba(16,25,20,0.35)] ring-1 ring-[#101914]/[0.07]"
    >
      {src && !failed.includes(src) ? (
        <Image
          src={src}
          alt={item.imageAlt || item.title}
          fill
          sizes="(min-width: 1024px) 44vw, (min-width: 640px) 80vw, 90vw"
          className="object-cover"
          onError={() => onError(src)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#101914]/[0.04] text-[#101914]/45">
          <ImageIcon aria-hidden="true" size={26} strokeWidth={1.3} />
          <span className="text-xs">Pigeon Engineering</span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#8A1538]/50 to-transparent"
      />
    </motion.div>
  );
}

export default function OurJourney() {
  const reduced = !!useReducedMotion();

  const wrapRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const yearRefs = useRef<Array<HTMLElement | null>>([]);
  const endRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const table = useRef<{
    lengths: number[];
    positions: number[];
  }>({
    lengths: [],
    positions: [],
  });

  const [layout, setLayout] = useState<Layout | null>(null);
  const [pathLength, setPathLength] = useState(0);
  const [reached, setReached] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);

  const raw = useMotionValue(0);

  const spring = useSpring(raw, {
    stiffness: 120,
    damping: 26,
    mass: 0.6,
  });

  const progress = reduced ? raw : spring;

  const dashOffset = useTransform(
    progress,
    (value) => Math.max(0, pathLength - value)
  );

  const birdX = useTransform(
    progress,
    (value) => pathRef.current?.getPointAtLength(value).x ?? 0
  );

  const birdY = useTransform(
    progress,
    (value) => pathRef.current?.getPointAtLength(value).y ?? 0
  );

  // Measure the actual year positions so the timeline remains aligned.
  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const rect = wrap.getBoundingClientRect();
    const width = wrap.clientWidth;
    const height = wrap.offsetHeight;

    const compact = !window.matchMedia("(min-width: 1024px)").matches;

    const center = compact ? 22 : width / 2;
    const sway = compact ? 0 : Math.min(32, width * 0.025);

    const nodes: Point[] = [];

    itemRefs.current.forEach((_, index) => {
      const year = yearRefs.current[index];
      if (!year) return;

      const yearRect = year.getBoundingClientRect();

      nodes.push({
        x: center + (index % 2 === 0 ? -sway : sway),
        y: yearRect.top - rect.top + yearRect.height / 2,
      });
    });

    if (endRef.current) {
      const endRect = endRef.current.getBoundingClientRect();

      nodes.push({
        x: center,
        y: endRect.top - rect.top + 10,
      });
    }

    if (nodes.length < 2) return;

    const pathPoints = [
      { x: center, y: 0 },
      ...nodes,
    ];

    setLayout({
      width,
      height,
      compact,
      nodes,
      path: buildPath(pathPoints),
    });
  }, []);

  useEffect(() => {
    measure();

    const wrap = wrapRef.current;

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;

    if (wrap) observer?.observe(wrap);

    window.addEventListener("resize", measure);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // Build a lookup table to convert scroll position into path distance.
  const onScroll = useCallback(() => {
    const wrap = wrapRef.current;
    const { lengths, positions } = table.current;

    if (!wrap || !lengths.length || !layout) return;

    const scrollY = Math.max(
      0,
      Math.min(
        layout.height,
        window.innerHeight * ANCHOR -
          wrap.getBoundingClientRect().top
      )
    );

    let low = 0;
    let high = positions.length - 1;

    while (low < high) {
      const mid = (low + high) >> 1;

      if (positions[mid] < scrollY) {
        low = mid + 1;
      } else {
        high = mid;
      }
    }

    const index = Math.max(1, low);

    const fraction =
      (scrollY - positions[index - 1]) /
      Math.max(0.0001, positions[index] - positions[index - 1]);

    const distance =
      lengths[index - 1] +
      (lengths[index] - lengths[index - 1]) *
        Math.max(0, Math.min(1, fraction));

    raw.set(distance);

    const passed = layout.nodes.filter(
      (node) => node.y <= scrollY + 4
    ).length;

    setReached((previous) =>
      previous === passed ? previous : passed
    );
  }, [layout, raw]);

  // Rebuild the lookup table whenever the responsive layout changes.
  useEffect(() => {
    const path = pathRef.current;
    if (!path || !layout) return;

    const length = path.getTotalLength();
    const samples = 400;

    const lengths: number[] = [];
    const positions: number[] = [];

    for (let i = 0; i <= samples; i++) {
      const distance = (i / samples) * length;
      const point = path.getPointAtLength(distance);

      lengths.push(distance);
      positions.push(point.y);
    }

    table.current = {
      lengths,
      positions,
    };

    setPathLength(length);
    onScroll();
  }, [layout, onScroll]);

  // Smooth scroll handling.
  useEffect(() => {
    let frame = 0;

    const schedule = () => {
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        onScroll();
      });
    };

    window.addEventListener("scroll", schedule, {
      passive: true,
    });

    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [onScroll]);

  const onError = useCallback((src: string) => {
    setFailed((previous) =>
      previous.includes(src) ? previous : [...previous, src]
    );
  }, []);

  if (!total) return null;

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: {
            opacity: 0,
            y: 24,
          },
          whileInView: {
            opacity: 1,
            y: 0,
          },
          viewport: {
            once: true,
            amount: 0.2,
          },
          transition: {
            duration: 0.8,
            delay,
            ease: EASE,
          },
        };

  return (
    <section
      id="our-journey"
      aria-labelledby="journey-heading"
      className="relative overflow-hidden bg-[#F5F2EC] py-14 text-[#101914] sm:py-16 lg:py-24"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_38%_at_50%_20%,#FFFFFF_0%,transparent_75%)]"
      />

      <div className="container-pigeon relative mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.header
          {...reveal()}
          className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center sm:mb-16 lg:mb-20"
        >
          <p className="mb-5 flex items-center gap-3 text-sm font-medium text-[#8A1538]">
            <span className="h-px w-8 bg-[#8A1538]" />
            Our journey
            <span className="h-px w-8 bg-[#8A1538]" />
          </p>

          <h2
            id="journey-heading"
            className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.05em]"
          >
            Built through{" "}
            <span className="text-[#8A1538]">
              experience and progress.
            </span>
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-7 text-[#101914]/70 sm:text-base">
            Since 2004, Pigeon Engineering has continued to develop
            its capabilities across Qatar&apos;s construction and
            industrial sectors.
          </p>
        </motion.header>

        {/* Timeline */}
        <div ref={wrapRef} className="relative">
          {/* Animated timeline path */}
          {layout && (
            <>
              <svg
                aria-hidden="true"
                width={layout.width}
                height={layout.height}
                viewBox={`0 0 ${layout.width} ${layout.height}`}
                className="pointer-events-none absolute left-0 top-0 z-0 overflow-visible"
              >
                <path
                  ref={pathRef}
                  d={layout.path}
                  fill="none"
                  stroke="#101914"
                  strokeOpacity="0.12"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {pathLength > 0 && (
                  <motion.path
                    d={layout.path}
                    fill="none"
                    stroke="#8A1538"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={pathLength}
                    style={{
                      strokeDashoffset: dashOffset,
                    }}
                  />
                )}

                {/* Timeline stops */}
                {layout.nodes.map((node, index) => {
                  const passed = index < reached;
                  const current = index === reached - 1;

                  return (
                    <g key={index}>
                      {current && !reduced && (
                        <motion.circle
                          cx={node.x}
                          cy={node.y}
                          fill="none"
                          stroke="#8A1538"
                          strokeWidth="1.5"
                          initial={{
                            r: 7,
                            opacity: 0.6,
                          }}
                          animate={{
                            r: 22,
                            opacity: 0,
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                        />
                      )}

                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={7}
                        fill={passed ? "#8A1538" : "#F5F2EC"}
                        stroke={passed ? "#8A1538" : "#BDB6AB"}
                        strokeWidth="2"
                        style={{
                          transition: "fill 400ms, stroke 400ms",
                        }}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Animated pigeon */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-20"
                style={{
                  x: birdX,
                  y: birdY,
                }}
              >
                <div className="-translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={
                      reduced
                        ? undefined
                        : {
                            y: [0, -4, 0],
                            rotate: [-5, 5, -5],
                          }
                    }
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`flex items-center justify-center rounded-full bg-[#8A1538] text-white shadow-[0_14px_30px_-10px_rgba(138,21,56,0.7),0_0_0_6px_rgba(138,21,56,0.12)] ${
                      layout.compact
                        ? "h-9 w-9"
                        : "h-12 w-12"
                    }`}
                  >
                    <Bird
                      size={layout.compact ? 17 : 22}
                      strokeWidth={1.7}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}

          {/* Milestone entries */}
          {milestones.map((item, index) => {
            const left = index % 2 === 0;
            const active = index < reached;

            const contentPosition = left
              ? "lg:col-start-1"
              : "lg:col-start-2";

            const photoPosition = left
              ? "lg:col-start-2"
              : "lg:col-start-1";

            return (
              <article
                key={`${item.year}-${index}`}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                className="relative z-10 grid grid-cols-1 gap-7 py-9 pl-12 sm:gap-8 sm:py-11 sm:pl-14 lg:grid-cols-2 lg:items-center lg:gap-x-28 lg:gap-y-0 lg:py-16 lg:pl-0"
              >
                {/* Year and description stay together */}
                <div
                  className={`min-w-0 ${contentPosition}`}
                >
                  <motion.div {...reveal()}>
                    <p
                      ref={(node) => {
                        yearRefs.current[index] = node;
                      }}
                      className={`font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-none tracking-[-0.065em] tabular-nums transition-colors duration-700 ${
                        active
                          ? "text-[#8A1538]"
                          : "text-[#101914]/25"
                      }`}
                    >
                      {item.year}
                    </p>
                  </motion.div>

                  <motion.div
                    {...reveal(0.08)}
                    className="mt-4"
                  >
                    <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.65rem)] font-medium leading-tight tracking-[-0.035em] text-[#101914]">
                      {item.title}
                    </h3>

                    <ul className="mt-5 max-w-xl space-y-3">
                      {item.description.map((point, pointIndex) => (
                        <li
                          key={`${index}-${pointIndex}`}
                          className="flex items-start gap-3 text-sm leading-[1.75] text-[#101914]/70 sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A1538]"
                          />

                          <span className="min-w-0">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Opposite-side image */}
                <div
                  className={`min-w-0 ${photoPosition}`}
                >
                  <Photo
                    item={item}
                    failed={failed}
                    onError={onError}
                    reduced={reduced}
                  />
                </div>
              </article>
            );
          })}

          {/* Timeline ending */}
          <div
            ref={endRef}
            className="relative z-10 flex flex-col items-center pb-3 pt-12 text-center sm:pt-16"
          >
            <motion.p
              {...reveal()}
              className="max-w-md pl-12 text-sm leading-7 text-[#101914]/65 sm:pl-14 sm:text-base sm:leading-8 lg:pl-0"
            >
              Every milestone marks progress. Every project carries
              that experience forward.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
