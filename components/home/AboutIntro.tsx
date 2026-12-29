"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Award, Minus, MoveRight, Plus, Target, Users } from "lucide-react";

type AboutIntroProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  secondaryText?: string;
  imageSrc?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_MS = 6000;

const highlights = [
  {
    label: "People",
    icon: Users,
    description:
      "We bring together qualified professionals and capable teams to meet the demands of every project.",
  },
  {
    label: "Expertise",
    icon: Award,
    description:
      "Our experience across construction, MEP, manpower, facilities management, and security supports diverse project requirements.",
  },
  {
    label: "Reliable delivery",
    icon: Target,
    description:
      "We focus on coordination, quality, safety, and accountability throughout project execution.",
  },
];

/* ──────────────────────────────────────────────────────────
   Scroll-built entrance. `reveal` is the 0→1 progress of the
   PIGEON mask below. Content assembles itself while the dark
   surface dissolves, so nothing "just appears".
   ────────────────────────────────────────────────────────── */

function Stage({
  reveal,
  from,
  to,
  y = 36,
  className,
  children,
}: {
  reveal: MotionValue<number>;
  from: number;
  to: number;
  y?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const opacity = useTransform(reveal, [from, to], [0, 1]);
  const ty = useTransform(reveal, [from, to], [y, 0]);
  return (
    <motion.div style={{ opacity, y: ty }} className={className}>
      {children}
    </motion.div>
  );
}

function RiseWord({
  word,
  reveal,
  from,
  to,
}: {
  word: string;
  reveal: MotionValue<number>;
  from: number;
  to: number;
}) {
  const y = useTransform(reveal, [from, to], ["110%", "0%"]);
  return (
    <span className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span style={{ y }} className="inline-block">
        {word}
      </motion.span>
    </span>
  );
}

function AboutContent({
  reveal,
  eyebrow = "Who we are",
  title = "A trusted partner for the work behind Qatar's growth.",
  description = "Pigeon Engineering Projects, Trading & General Services has grown from a modest beginning in 2004 into a well-known group of companies supporting Qatar's construction and service industries.",
  secondaryText = "From commercial and residential construction to technical manpower, facilities management and security, we bring qualified people and dependable delivery to every brief.",
  imageSrc = "/images/08.png",
}: AboutIntroProps & { reveal: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.4 });

  /* accordion: cycles by itself until the visitor takes over */
  const [open, setOpen] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [ready, setReady] = useState(false);
  useMotionValueEvent(reveal, "change", (v) => setReady(v > 0.97));
  const running = autoplay && ready && inView && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setOpen((o) => (o + 1) % highlights.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [running, open]);

  /* image: opens from a window, then reacts to the pointer */
  const inset = useTransform(reveal, [0.45, 0.9], [16, 0]);
  const radius = useTransform(reveal, [0.45, 0.9], [44, 0]);
  const clipPath = useMotionTemplate`inset(${inset}% ${inset}% ${inset}% ${inset}% round ${radius}px)`;

  const px = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(-((e.clientX - r.left) / r.width - 0.5) * 22);
    py.set(-((e.clientY - r.top) / r.height - 0.5) * 22);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  /* badge year counts up as the section lands */
  const yearRaw = useTransform(reveal, [0.8, 0.97], [1984, 2004]);
  const year = useTransform(yearRaw, (v) => Math.round(v));

  const words = title.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#F5F2EC] px-5 py-16 sm:px-8 md:px-12 lg:py-[clamp(2.5rem,6svh,6rem)]"
    >
    

      {/* Brand mark, gently floating */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-24 opacity-[0.04]"
        animate={reduce ? undefined : { y: [0, -22, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/images/pigeon.png"
          alt=""
          width={560}
          height={560}
          className="h-auto w-[300px] md:w-[460px] lg:w-[580px]"
        />
      </motion.div>

      <div className="container-pigeon relative z-10 w-full">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-[clamp(2.5rem,5vw,6rem)]">
          {/* ───────── Image ───────── */}
          <div className="relative min-w-0">
            <motion.div
              style={reduce ? undefined : { clipPath }}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              className="relative aspect-[4/4.6] overflow-hidden bg-[#101914] lg:aspect-auto lg:h-[min(72svh,720px)]"
            >
              <motion.div className="absolute inset-0" style={{ x: px, y: py }}>
                <motion.div
                  className="absolute inset-0"
                  animate={reduce ? undefined : { scale: [1.08, 1.16, 1.08] }}
                  transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                >
                  <video
  src="/videos/why-us.mp4"
  autoPlay
  loop
  muted
  playsInline
  preload="metadata"
  className="absolute inset-0 h-full w-full object-cover"
/>
                </motion.div>
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/55 via-transparent to-transparent" />
            </motion.div>

            {/* Established badge — floats over the image edge */}
            <Stage
              reveal={reveal}
              from={0.78}
              to={0.97}
              y={24}
              className="absolute -bottom-5 left-5 sm:left-7"
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="bg-[#F5F2EC] px-5 py-4 text-[#101914] shadow-[0_24px_50px_-24px_rgba(16,25,20,0.45)]"
              >
                <p className="text-xs text-[#101914]/55">Established in Qatar</p>
                <motion.p className="mt-1 text-4xl font-medium tabular-nums tracking-[-0.05em]">
                  {year}
                </motion.p>
              </motion.div>
            </Stage>
          </div>

          {/* ───────── Copy ───────── */}
          <div className="min-w-0 pt-2">
            <Stage reveal={reveal} from={0.5} to={0.7} y={16} className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#8A1538]" />
              <span className="text-sm font-medium text-[#8A1538]">{eyebrow}</span>
            </Stage>

            <h2
              aria-label={title}
              className="max-w-3xl text-[clamp(2.25rem,3.9vw,2.6rem)] font-medium leading-[1.04] tracking-[-0.05em] text-[#101914]"
            >
              {words.map((w, i) => {
                const from = Math.min(0.58 + i * 0.025, 0.8);
                return <RiseWord key={i} word={w} reveal={reveal} from={from} to={from + 0.14} />;
              })}
            </h2>

            <div className="mt-6 max-w-xl space-y-4">
              <Stage reveal={reveal} from={0.68} to={0.86}>
                <p className="text-sm leading-7 text-[#101914]/70 sm:text-base">{description}</p>
              </Stage>
              <Stage reveal={reveal} from={0.72} to={0.9}>
                <p className="text-sm leading-7 text-[#101914]/55 sm:text-base">{secondaryText}</p>
              </Stage>
            </div>

            {/* What defines us — accordion */}
            <div className="mt-8 border-t border-[#101914]/15">
              {highlights.map((item, i) => {
                const Icon = item.icon;
                const isOpen = open === i;
                const filling = isOpen && running;
                return (
                  <Stage
                    key={item.label}
                    reveal={reveal}
                    from={0.74 + i * 0.045}
                    to={0.9 + i * 0.03}
                    y={26}
                    className="relative border-b border-[#101914]/15"
                  >
                    {/* active line: fills over the autoplay interval */}
                    <motion.span
                      key={filling ? `run-${open}` : `idle-${isOpen}`}
                      aria-hidden="true"
                      className="absolute -top-px left-0 h-[2px] w-full origin-left bg-[#8A1538]"
                      initial={{ scaleX: isOpen && !filling ? 1 : 0 }}
                      animate={{ scaleX: isOpen ? 1 : 0 }}
                      transition={{
                        duration: reduce ? 0 : filling ? AUTOPLAY_MS / 1000 : 0.5,
                        ease: filling ? "linear" : EASE,
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setAutoplay(false);
                        setOpen(isOpen ? -1 : i);
                      }}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-6 py-3.5 text-left"
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105 ${
                            isOpen
                              ? "border-[#8A1538] bg-[#8A1538] text-white"
                              : "border-[#101914]/15 text-[#101914]/55 group-hover:border-[#8A1538] group-hover:text-[#8A1538]"
                          }`}
                        >
                          <Icon size={17} strokeWidth={1.6} />
                        </span>
                        <span
                          className={`text-xl font-medium tracking-[-0.02em] transition-all duration-300 group-hover:translate-x-1 md:text-2xl ${
                            isOpen ? "text-[#101914]" : "text-[#101914]/60"
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <span className="text-[#101914]/40 transition-colors group-hover:text-[#8A1538]">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-lg pb-6 pl-14 text-sm leading-7 text-[#101914]/60 md:text-base md:leading-7">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Stage>
                );
              })}
            </div>

            {/* CTAs */}
            <Stage
              reveal={reveal}
              from={0.85}
              to={0.97}
              y={18}
              className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-4 text-sm font-medium text-[#101914]"
              >
                Discover Pigeon
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#8A1538] text-white transition-transform duration-500 group-hover:rotate-45">
                  {!reduce && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-[#8A1538]"
                      animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  <ArrowUpRight size={17} />
                </span>
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#101914]/55 transition-colors hover:text-[#8A1538]"
              >
                Get in touch
                <MoveRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Stage>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────
   PIGEON REVEAL — all animation controls are here.
   The content never uses position: sticky or position: fixed.
   ────────────────────────────────────────────────────────── */
const REVEAL_CONFIG = {
  desktopScroll: 220, // Extra scroll in svh. 300 = slower; 150 = faster.
  mobileScroll: 120,  // Shorter runway for touch devices.
  zoomStart: 0.10,    // Initial hold before the text begins to grow.
  zoomEnd: 0.90,      // End of the gradual zoom.
  maxScale: 14,       // Maximum magnification of the text cutout.
  fadeStart: 0.58,    // Start dissolving the dark surface.
  fadeEnd: 0.91,      // Complete reveal; leaves a little reading time.
  smoothingMs: 115,  // Higher = more float / slower visual response.
  maskColor: "#101914",
} as const;

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smoothStep = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};

/* Native scroll controller. Kept separate from React rendering so a scroll
   never triggers a component re-render or resets the accordion. It also
   publishes `progress` to a MotionValue so the content can build itself. */
function mountReveal(
  root: HTMLDivElement,
  panel: HTMLDivElement,
  content: HTMLDivElement,
  spacer: HTMLDivElement,
  overlay: HTMLDivElement,
  svg: SVGSVGElement,
  letters: SVGGElement,
  word: SVGTextElement,
  caption: HTMLDivElement,
  reveal: MotionValue<number>,
) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width: 1023px)");
  let raf = 0;
  let lastTime = 0;
  let progress = 0;
  let runway = 0;
  let width = 0;
  let height = 0;
  let enabled = false;
  let initialized = false;

  const hide = () => {
    overlay.style.visibility = "hidden";
    overlay.style.opacity = "0";
    content.removeAttribute("inert");
  };

  function draw(time: number) {
    raf = 0;
    if (!enabled || runway <= 0) return;

    // Exact (unsmoothed) position is essential: it keeps the actual section
    // in the viewport during the reveal, even during a very fast scroll.
    const distance = clamp(-root.getBoundingClientRect().top, 0, runway);
    const target = distance / runway;
    panel.style.transform = `translate3d(0, ${distance}px, 0)`;

    const dt = lastTime ? clamp(time - lastTime, 1, 64) : 16;
    lastTime = time;
    if (!initialized || target === 0 || target === 1) {
      progress = target;
      initialized = true;
    } else {
      progress += (target - progress) * (1 - Math.exp(-dt / REVEAL_CONFIG.smoothingMs));
      if (Math.abs(target - progress) < 0.0005) progress = target;
    }
    reveal.set(progress);

    const zoom = smoothStep((progress - REVEAL_CONFIG.zoomStart) /
      (REVEAL_CONFIG.zoomEnd - REVEAL_CONFIG.zoomStart));
    // Exponential interpolation avoids an abrupt first jump in text size.
    const scale = Math.pow(REVEAL_CONFIG.maxScale, zoom);
    const fade = smoothStep((progress - REVEAL_CONFIG.fadeStart) /
      (REVEAL_CONFIG.fadeEnd - REVEAL_CONFIG.fadeStart));
    const alpha = 1 - fade;
    letters.setAttribute("transform", `translate(${width / 2} ${height / 2}) scale(${scale}) translate(${-width / 2} ${-height / 2})`);
    overlay.style.opacity = String(alpha);
    caption.style.opacity = String(1 - smoothStep((progress - 0.06) / 0.24));

    if (alpha <= 0.001) hide();
    else {
      overlay.style.visibility = "visible";
      // Avoid invisible links/buttons being keyboard-focusable during the mask.
      content.setAttribute("inert", "");
    }
    if (progress !== target) schedule();
  }

  function schedule() {
    if (!raf && enabled) raf = requestAnimationFrame(draw);
  }

  function measure() {
    if (reducedMotion.matches) {
      enabled = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      initialized = false;
      spacer.style.height = "0px";
      panel.style.transform = "none";
      reveal.set(1);
      hide();
      return;
    }
    enabled = true;
    // The spacer is in normal document flow, and its exact measured height
    // equals the panel's maximum translation. No blank gap after the reveal.
    spacer.style.height = `${mobile.matches ? REVEAL_CONFIG.mobileScroll : REVEAL_CONFIG.desktopScroll}svh`;
    runway = spacer.getBoundingClientRect().height;
    width = overlay.clientWidth;
    height = overlay.clientHeight;
    if (!width || !height || !runway) {
      reveal.set(1);
      hide();
      return;
    }
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    word.setAttribute("x", String(width / 2));
    word.setAttribute("y", String(height / 2));
    word.setAttribute("font-size", String(Math.min(width * 0.24, height * 0.58)));
    word.setAttribute("textLength", String(width * 0.93));
    // First pass runs synchronously so the content never flashes before the mask.
    if (!initialized) draw(performance.now());
    else schedule();
  }

  // Recalculate immediately on resize, orientation or accessibility changes.
  const observer = new ResizeObserver(measure);
  observer.observe(overlay);
  window.addEventListener("resize", measure, { passive: true });
  window.addEventListener("scroll", schedule, { passive: true });
  reducedMotion.addEventListener("change", measure);
  mobile.addEventListener("change", measure);
  measure();

  return () => {
    enabled = false;
    if (raf) cancelAnimationFrame(raf);
    observer.disconnect();
    window.removeEventListener("resize", measure);
    window.removeEventListener("scroll", schedule);
    reducedMotion.removeEventListener("change", measure);
    mobile.removeEventListener("change", measure);
    spacer.style.height = "0px";
    panel.style.transform = "none";
    reveal.set(1);
    hide();
  };
}

export default function AboutIntro(props: AboutIntroProps) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const letters = useRef<SVGGElement>(null);
  const word = useRef<SVGTextElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const maskId = `pigeon-reveal-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  // 1 = fully built, so the content is visible if scripts or motion are off.
  const reveal = useMotionValue(1);

  useEffect(() => {
    if (!root.current || !panel.current || !content.current || !spacer.current ||
        !overlay.current || !svg.current || !letters.current || !word.current || !caption.current) return;
    return mountReveal(root.current, panel.current, content.current, spacer.current,
      overlay.current, svg.current, letters.current, word.current, caption.current, reveal);
  }, [reveal]);

  return (
    <div ref={root} className="relative isolate bg-[#F5F2EC]" style={{ overflowAnchor: "none" }}>
      <div ref={panel} className="relative">
        <div ref={content}>
          <AboutContent {...props} reveal={reveal} />
        </div>

        {/* SVG luminance mask: black text cuts real transparent holes in the
            dark rectangle, exposing the actual section directly beneath. */}
        <div ref={overlay} aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[100svh] overflow-hidden"
          style={{ visibility: "hidden", opacity: 0 }}>
          <svg ref={svg} width="50%" height="50%"
            className="absolute inset-0 block h-full w-full"
            xmlns="http://www.w3.org/2000/svg">
            <defs>
              <mask id={maskId} x="0" y="0" width="100%" height="100%"
                maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse"
                style={{ maskType: "luminance" }}>
                <rect width="100%" height="100%" fill="white" />
                <g ref={letters}>
                  <text ref={word} x="100%" y="100%" textAnchor="middle"
                    dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif"
                    fontWeight="1000" fontSize="100" lengthAdjust="spacingAndGlyphs"
                    fill="black">PIGEON</text>
                </g>
              </mask>
            </defs>
            <rect width="100%" height="100%" fill={REVEAL_CONFIG.maskColor}
              mask={`url(#${maskId})`} />
          </svg>
          <div ref={caption} className="absolute inset-0 flex flex-col items-center justify-between px-5 py-[10svh] text-center text-[#F5F2EC]">
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/65">Born and raised in Qatar · Since 2004</p>
            <div className="flex flex-col items-center gap-4">
              <p className="text-sm italic text-white/75">The people behind the progress.</p>
              <span className="h-9 w-px bg-white/40" />
              <span className="text-[9px] uppercase tracking-[0.22em] text-white/60">Scroll to discover</span>
            </div>
          </div>
        </div>
      </div>
      <div ref={spacer} aria-hidden="true" style={{ height: 0 }} />
    </div>
  );
}