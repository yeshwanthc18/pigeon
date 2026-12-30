"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  easeInOut,
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

type HeroProps = { heroImage: string };

const EASE = [0.16, 1, 0.3, 1] as const;
const PHOTO_PATHS = [
  "/images/al-bayt.jpg",
  "/images/lusail.jpg",
  "/images/metro.jpg",
  "/image/Civil & MEP Works.jpg.jpeg",
  "/image/Cleaning, Hospitality.jpg.jpeg",
  "/image/Construction Works.jpg.jpeg",
  "/image/HR Staffing.jpg.jpeg",
  "/image/Security Services.jpg.jpeg",
  "/image/Technical Manpower .jpg.jpeg",
];

const LEFT_IMAGES = [
  "/image/Construction Works.jpg.jpeg",
  "/image/Technical Manpower .jpg.jpeg",
  "/image/HR Staffing.jpg.jpeg",
  "/image/Security Services.jpg.jpeg",
];
const RIGHT_IMAGES = [
  "/images/al-bayt.jpg",
  "/images/lusail.jpg",
  "/images/metro.jpg",
  "/images/02.png",
];

const TILE_COUNT = 24;

/* ──────────────────────────────────────────────────────────
   SCROLL TIMELINE — edit here. Values are fractions (0–1) of the
   hero's scroll runway.
   ────────────────────────────────────────────────────────── */
const HERO_HEIGHT_SVH = 440; // total height of the pinned hero. Bigger = slower.
const INFO_FADE = [0.03, 0.16] as const; // eyebrow, paragraph, buttons leave
const SPLIT = [0.1, 0.3] as const; // headline halves slide apart and shrink
const EXIT = [0.62, 0.76] as const; // halves + images drift away
const STATEMENT = [0.78, 0.93] as const; // "One company. More possibilities."
const SPLIT_SCALE = { desktop: 0.66, mobile: 0.88 } as const;

const PARALLAX_CONFIG = {
  positionX: 78,
  positionY: 58,
  velocityBoost: 0.045,
  maxVelocity: 2200,
  maxX: 145,
  maxY: 110,
  springStiffness: 115,
  springDamping: 24,
  velocityDecay: 0.7,
} as const;

const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value));

/* ───────── Background mosaic tile (unchanged) ───────── */

function MosaicTile({
  index,
  photos,
  reduceMotion,
}: {
  index: number;
  photos: string[];
  reduceMotion: boolean;
}) {
  const [active, setActive] = useState(index % photos.length);
  const [incoming, setIncoming] = useState<number | null>(null);

  useEffect(() => {
    if (reduceMotion || photos.length < 2) return;
    const timeout = window.setTimeout(
      () => {
        setIncoming(
          (active + 1 + (index % (photos.length - 1))) % photos.length,
        );
      },
      3200 + (index % 8) * 530,
    );
    return () => window.clearTimeout(timeout);
  }, [active, index, photos.length, reduceMotion]);

  useEffect(() => {
    if (incoming === null) return;
    const timeout = window.setTimeout(() => {
      setActive(incoming);
      setIncoming(null);
    }, 1150);
    return () => window.clearTimeout(timeout);
  }, [incoming]);

  return (
    <div className="relative min-h-0 min-w-0 overflow-hidden rounded-[14px] bg-[#203027] sm:rounded-[18px] lg:rounded-[22px]">
      <Image
        src={photos[active]}
        alt=""
        fill
        priority={index < 6}
        sizes="(max-width: 639px) 30vw, (max-width: 1023px) 24vw, 19vw"
        className="object-cover"
      />
      {incoming !== null && (
        <motion.div
          key={`${index}-${incoming}`}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.045 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: EASE }}
        >
          <Image
            src={photos[incoming]}
            alt=""
            fill
            sizes="(max-width: 639px) 30vw, (max-width: 1023px) 24vw, 19vw"
            className="object-cover"
          />
        </motion.div>
      )}
    </div>
  );
}

/* ───────── Gallery card that builds itself with scroll ───────── */

function RevealCard({
  src,
  progress,
  from,
  to,
  dy,
}: {
  src: string;
  progress: MotionValue<number>;
  from: number;
  to: number;
  dy: number; // px it travels from (negative = from above, positive = from below)
}) {
  const opacity = useTransform(progress, [from, to], [0, 1]);
  const y = useTransform(progress, [from, to], [dy, 0], { ease: easeInOut });
  const imgScale = useTransform(progress, [from, to + 0.1], [1.3, 1]);
  return (
    <motion.div
      style={{ opacity, y }}
      className="relative min-w-0 flex-1 overflow-hidden rounded-[14px] bg-[#203027] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] sm:rounded-[18px] lg:rounded-[22px]"
    >
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <Image
          src={src}
          alt=""
          fill
          sizes="(max-width: 1023px) 45vw, 24vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#07100C]/35 to-transparent" />
    </motion.div>
  );
}

/** A row of two cards pinned to the top or bottom of one half of the screen. */
function Band({
  images,
  progress,
  start,
  dy,
  drift,
  className,
}: {
  images: [string, string];
  progress: MotionValue<number>;
  start: number;
  dy: number;
  drift: number; // px the whole band travels over the hold
  className: string;
}) {
  const y = useTransform(progress, [0.28, 0.72], [0, drift]);
  return (
    <motion.div
      style={{ y }}
      className={`absolute flex gap-3 p-3 lg:gap-4 lg:p-4 ${className}`}
    >
      <RevealCard
        src={images[0]}
        progress={progress}
        from={start}
        to={start + 0.14}
        dy={dy}
      />
      <RevealCard
        src={images[1]}
        progress={progress}
        from={start + 0.03}
        to={start + 0.17}
        dy={dy}
      />
    </motion.div>
  );
}

/* ───────── Hero ───────── */

export default function Hero({ heroImage }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLSpanElement>(null);
  const rightRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = Boolean(useReducedMotion());

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, {
    stiffness: PARALLAX_CONFIG.springStiffness,
    damping: PARALLAX_CONFIG.springDamping,
    mass: 0.75,
  });
  const y = useSpring(pointerY, {
    stiffness: PARALLAX_CONFIG.springStiffness,
    damping: PARALLAX_CONFIG.springDamping,
    mass: 0.75,
  });
  const lastPointer = useRef<{ x: number; y: number; time: number } | null>(
    null,
  );
  const velocityOffset = useRef({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  /* background */
  const scale = useTransform(progress, [0, 1], [1.07, 1.16]);
  const scrollY = useTransform(progress, [0, 1], [0, -55]);
  const mosaicY = useTransform(() => y.get() + scrollY.get());
  const dim = useTransform(
    progress,
    [SPLIT[0], SPLIT[1], EXIT[1], STATEMENT[0]],
    [0, 0.35, 0.35, 0.1],
  );

  /* phase 1 — supporting copy leaves, headline stays */
  const infoOpacity = useTransform(
    progress,
    [INFO_FADE[0], INFO_FADE[1]],
    [1, 0],
  );
  const infoY = useTransform(progress, [INFO_FADE[0], INFO_FADE[1]], [0, -28]);
  const infoVisibility = useTransform(infoOpacity, (v) =>
    v < 0.02 ? "hidden" : "visible",
  );
  const cueOpacity = useTransform(progress, [0, 0.08], [1, 0]);

  /* phase 2 — headline halves travel to their sides */
  const split = useTransform(progress, [SPLIT[0], SPLIT[1]], [0, 1], {
    ease: easeInOut,
  });
  const exit = useTransform(progress, [EXIT[0], EXIT[1]], [0, 1], {
    ease: easeInOut,
  });
  const lTx = useMotionValue(0);
  const lTy = useMotionValue(0);
  const rTx = useMotionValue(0);
  const rTy = useMotionValue(0);
  const splitScale = useMotionValue<number>(SPLIT_SCALE.desktop);
  const leftX = useTransform(() => split.get() * lTx.get() - exit.get() * 160);
  const leftY = useTransform(() => split.get() * lTy.get());
  const rightX = useTransform(() => split.get() * rTx.get() + exit.get() * 160);
  const rightY = useTransform(() => split.get() * rTy.get());
  const chunkScale = useTransform(
    () => 1 + (splitScale.get() - 1) * split.get(),
  );
  const chunkOpacity = useTransform(exit, [0, 0.85], [1, 0]);
  const galleryOpacity = useTransform(exit, [0, 0.85], [1, 0]);

  /* phase 3 — statement */
  const statementOpacity = useTransform(
    progress,
    [STATEMENT[0], STATEMENT[1]],
    [0, 1],
  );
  const statementY = useTransform(
    progress,
    [STATEMENT[0], STATEMENT[1]],
    [35, 0],
  );

  /* Measure where each half naturally sits, then aim it at its side of the
     screen. Done in JS so it stays exact at any viewport or font size. */
  useEffect(() => {
    if (reduceMotion) return;
    const stage = stickyRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    if (!stage || !left || !right) return;

    const measure = () => {
      const s = stage.getBoundingClientRect();
      const desktop = window.innerWidth >= 1024;
      const natural = (el: HTMLElement, curX: number, curY: number) => {
        const b = el.getBoundingClientRect();
        return {
          x: b.left + b.width / 2 - s.left - curX,
          y: b.top + b.height / 2 - s.top - curY,
        };
      };
      const l = natural(left, leftX.get(), leftY.get());
      const r = natural(right, rightX.get(), rightY.get());
      const targetL = desktop
        ? { x: s.width * 0.25, y: s.height * 0.5 }
        : { x: s.width * 0.5, y: s.height * 0.37 };
      const targetR = desktop
        ? { x: s.width * 0.75, y: s.height * 0.5 }
        : { x: s.width * 0.5, y: s.height * 0.63 };
      lTx.set(targetL.x - l.x);
      lTy.set(targetL.y - l.y);
      rTx.set(targetR.x - r.x);
      rTy.set(targetR.y - r.y);
      splitScale.set(desktop ? SPLIT_SCALE.desktop : SPLIT_SCALE.mobile);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [
    reduceMotion,
    leftX,
    leftY,
    rightX,
    rightY,
    lTx,
    lTy,
    rTx,
    rTy,
    splitScale,
  ]);

  const photos = [
    heroImage,
    ...PHOTO_PATHS.filter((path) => path !== heroImage),
  ];

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const now = event.timeStamp;
    const previous = lastPointer.current;
    const baseX =
      ((event.clientX - rect.left) / rect.width - 0.5) *
      -PARALLAX_CONFIG.positionX;
    const baseY =
      ((event.clientY - rect.top) / rect.height - 0.5) *
      -PARALLAX_CONFIG.positionY;
    if (previous) {
      const dt = Math.max(8, now - previous.time);
      const vx = clamp(
        ((event.clientX - previous.x) / dt) * 1000,
        PARALLAX_CONFIG.maxVelocity,
      );
      const vy = clamp(
        ((event.clientY - previous.y) / dt) * 1000,
        PARALLAX_CONFIG.maxVelocity,
      );
      velocityOffset.current.x =
        velocityOffset.current.x * PARALLAX_CONFIG.velocityDecay -
        vx *
          PARALLAX_CONFIG.velocityBoost *
          (1 - PARALLAX_CONFIG.velocityDecay);
      velocityOffset.current.y =
        velocityOffset.current.y * PARALLAX_CONFIG.velocityDecay -
        vy *
          PARALLAX_CONFIG.velocityBoost *
          (1 - PARALLAX_CONFIG.velocityDecay);
    }
    lastPointer.current = { x: event.clientX, y: event.clientY, time: now };
    pointerX.set(clamp(baseX + velocityOffset.current.x, PARALLAX_CONFIG.maxX));
    pointerY.set(clamp(baseY + velocityOffset.current.y, PARALLAX_CONFIG.maxY));
  }

  function onPointerLeave() {
    lastPointer.current = null;
    velocityOffset.current = { x: 0, y: 0 };
    pointerX.set(0);
    pointerY.set(0);
  }

  const headlineCls =
    "font-display text-[clamp(2.6rem,min(7vw,11svh),6.5rem)] font-medium leading-[1.01] tracking-[-0.06em]";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative bg-[#F5F2EC]"
      style={{ height: reduceMotion ? "100svh" : `${HERO_HEIGHT_SVH}svh` }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 isolate h-[100svh] min-h-[580px] overflow-hidden bg-[#101914] text-white"
      >
        {/* Mosaic */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[12%] -z-20"
          style={reduceMotion ? undefined : { x, y: mosaicY, scale }}
        >
          <div className="grid h-full w-full grid-cols-4 grid-rows-6 gap-2.5 sm:gap-3 lg:grid-cols-6 lg:grid-rows-4 lg:gap-4">
            {Array.from({ length: TILE_COUNT }, (_, index) => (
              <MosaicTile
                key={index}
                index={index}
                photos={photos}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[#07100C]/55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(7,16,12,0.15)_0%,rgba(7,16,12,0.5)_100%)]"
        />
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[#07100C]"
            style={{ opacity: dim }}
          />
        )}

        {/* Split-phase gallery: sits behind the headline halves */}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: galleryOpacity }}
            className="pointer-events-none absolute inset-0 z-[5] top-20"
          >
            {/* left half — "The right people" */}
            <Band
              images={[LEFT_IMAGES[0], LEFT_IMAGES[1]]}
              progress={progress}
              start={0.2}
              dy={-70}
              drift={-30}
              className="left-0 top-0 h-[17svh] w-full lg:h-[29svh] lg:w-1/2"
            />
            <Band
              images={[LEFT_IMAGES[2], LEFT_IMAGES[3]]}
              progress={progress}
              start={0.27}
              dy={70}
              drift={-30}
              className="bottom-0 left-0 hidden h-[29svh] w-1/2 lg:flex"
            />
            {/* Center image — appears and disappears */}
            <motion.div
              aria-hidden="true"
              className="absolute left-[42%] top-[24%] z-10 w-[220px]  lg:w-[320px]"
              style={{
                opacity: useTransform(
                  progress,
                  [0.35, 0.45, 0.65, 0.75],
                  [0, 1, 1, 0],
                ),
                y: useTransform(progress, [0.35, 0.5, 0.75], [40, 0, -40]),
              }}
            >
              <img
                src="/images/pigeon1.png"
                alt=""
                className="h-full w-full rounded-2xl object-cover"
              />
            </motion.div>
            {/* right half — "for every part of the job" */}
            <Band
              images={[RIGHT_IMAGES[0], RIGHT_IMAGES[1]]}
              progress={progress}
              start={0.23}
              dy={-70}
              drift={30}
              className="left-1/2 -top-4 hidden h-[29svh] w-1/2 lg:flex"
            />
            <Band
              images={[RIGHT_IMAGES[2], RIGHT_IMAGES[3]]}
              progress={progress}
              start={0.3}
              dy={70}
              drift={30}
              className="bottom-4 left-0 h-[17svh] w-full lg:left-1/2 lg:h-[29svh] lg:w-1/2"
            />
          </motion.div>
        )}

        {/* Copy */}
        <div className="container-pigeon relative z-10 flex h-full flex-col items-center justify-center px-5 pb-12 pt-24 text-center sm:px-8">
          <motion.div
            style={
              reduceMotion
                ? undefined
                : { opacity: infoOpacity, y: infoY, visibility: infoVisibility }
            }
          >
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 sm:text-xs"
            >
              <span className="h-px w-6 bg-[#D89BAE]" />
              Born and raised in Qatar since 2004
              <span className="h-px w-6 bg-[#D89BAE]" />
            </motion.p>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.12, ease: EASE }}
            className={`max-w-[1180px] ${headlineCls}`}
          >
            <motion.span
              ref={leftRef}
              className="block"
              style={
                reduceMotion
                  ? undefined
                  : {
                      x: leftX,
                      y: leftY,
                      scale: chunkScale,
                      opacity: chunkOpacity,
                    }
              }
            >
              The right people
            </motion.span>
            <motion.span
              ref={rightRef}
              className="block"
              style={
                reduceMotion
                  ? undefined
                  : {
                      x: rightX,
                      y: rightY,
                      scale: chunkScale,
                      opacity: chunkOpacity,
                    }
              }
            >
              <span className="block text-[#E5A9BC]">for every part</span>
              <span className="block">of the job.</span>
            </motion.span>
          </motion.h1>

          <motion.div
            style={
              reduceMotion
                ? undefined
                : { opacity: infoOpacity, y: infoY, visibility: infoVisibility }
            }
          >
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
              className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8"
            >
              Construction, manpower, facilities and more. Integrated solutions,
              delivered by experienced people across Qatar.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.5, ease: EASE }}
              className="mt-9 flex flex-wrap justify-center gap-3"
            >
              <Link
                href="/contact"
                className="group inline-flex min-h-12 items-center rounded-lg gap-5 bg-[#8A1538] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#A52A4D]"
              >
                Request manpower
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/job-portal"
                className="group inline-flex min-h-12  rounded-lg items-center gap-5 border border-white/60 bg-black/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                Find a job
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Statement */}
        {!reduceMotion && (
          <motion.div
            style={{ opacity: statementOpacity, y: statementY }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-5 text-center"
          >
            <h2 className="max-w-4xl font-display text-[clamp(2.5rem,6vw,6rem)] font-medium leading-[1.05] tracking-[-0.05em]">
              One company.{" "}
              <span className="text-[#E5A9BC]">More possibilities.</span>
            </h2>
          </motion.div>
        )}

        {!reduceMotion && (
          <motion.div
            style={{ opacity: cueOpacity }}
            className="pointer-events-none absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 text-xs text-white/70"
          >
            <ArrowDown size={14} /> Scroll to explore
          </motion.div>
        )}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-20 h-[3px] w-full origin-left bg-[#8A1538]"
            style={{ scaleX: progress }}
          />
        )}
      </div>
    </section>
  );
}
