"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Quote,
} from "lucide-react";

type Testimonial = {
  quote: string;
  company: string;
  role?: string;
  image?: string;
};

type TestimonialsSectionProps = {
  testimonials?: Testimonial[];
  workerImage: string;
};

/* ── CUSTOMIZE THE CAROUSEL HERE ── */
const TESTIMONIAL_CONFIG = {
  autoplayMs: 8500,       // Time per testimonial. 10000 = 10 seconds.
  transitionSeconds: 0.6, // Quote crossfade duration.
  pauseOnHover: true,     // Pause while the visitor reads a quote.
  imageFit: "object-cover", // Use "object-contain" to show the full image.
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

const defaultTestimonials: Testimonial[] = [
  {
    company: "HX Steel W.L.L.",
    quote: "The relationship between Pigeon and us has now exceeded two years and is a very positive one. During this period Pigeon has satisfied our requirements fully. Pigeon is an extremely customer centric organization & we are pleased to be associated with them for so many years.",
  },
  {
    company: "Aspire Zone Hotel",
    quote: "I must say that we are extremely satisfied with their service. Overall the project was a success. Finally, I would like to thank Pigeon for hard work, dedication and professionalism as reflected in the success of the project.",
  },
  {
    company: "QAFCO",
    quote: "I have found great value and professional correspondence in all of the work with Pigeon. Pigeon has provided high quality workmanship and I would highly recommend their services. Expect the best, Pigeon.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

const controlClass =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#F5F2EC] transition-colors hover:border-[#F5F2EC] hover:bg-[#F5F2EC] hover:text-[#101914] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A9BC] disabled:cursor-not-allowed disabled:opacity-30";

/* Native image supports both public-folder and remote photos without changing
   next.config. A blank or failed image never renders an empty src attribute. */
function WorkforcePhoto({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  const validSrc = src.trim();
  if (!validSrc || failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={validSrc}
      alt="Pigeon Engineering workforce"
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={`absolute inset-0 h-full w-full ${TESTIMONIAL_CONFIG.imageFit} object-center`}
    />
  );
}

export default function TestimonialsSection({
  testimonials = defaultTestimonials,
  workerImage,
}: TestimonialsSectionProps) {
  const items = testimonials.length ? testimonials : defaultTestimonials;
  const count = items.length;
  const [selected, setSelected] = useState(0);
  const active = selected % count;
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useInView(sectionRef, { amount: 0.18 });
  const elapsed = useRef(0);
  const progress = useMotionValue(0);
  const running = count > 1 && visible && !reduce && !paused && !hovered && !focusWithin;

  // Auto-advance uses elapsed time, not a React update on each animation frame.
  // Leaving the viewport, hovering, or focusing controls preserves the timer.
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (!document.hidden) {
        elapsed.current += Math.min(Math.max(now - last, 0), 64);
        if (elapsed.current >= TESTIMONIAL_CONFIG.autoplayMs) {
          elapsed.current = 0;
          setSelected((value) => (value + 1) % count);
        }
        progress.set(elapsed.current / TESTIMONIAL_CONFIG.autoplayMs);
      }
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const onVisibility = () => { last = performance.now(); };
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [running, count, progress]);

  useEffect(() => {
    elapsed.current = 0;
    progress.set(0);
  }, [count, progress]);

  const resetTimer = () => {
    elapsed.current = 0;
    progress.set(0);
  };
  const select = (i: number) => {
    resetTimer();
    setSelected((i + count) % count);
  };
  const move = (delta: number) => {
    resetTimer();
    setSelected((i) => ((i % count) + delta + count) % count);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Client testimonials"
      className="bg-[#F5F2EC] px-5 py-16 text-[#101914] sm:px-8 md:py-24 lg:px-12 lg:py-28"
    >
      <div className="container-pigeon">
        {/* Editorial introduction */}
        <motion.header
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduce ? 0 : 0.75, ease: EASE }}
          className="mb-9 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#8A1538]">
              <span aria-hidden="true" className="h-px w-8 bg-[#8A1538]" />
              Client testimonials
            </p>
            <h2 className="max-w-3xl font-display text-[clamp(2.5rem,5.1vw,5rem)] font-medium leading-[1.03] tracking-[-0.055em]">
              Relationships built <span className="text-[#8A1538]">on trust.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-[#101914]/65 sm:text-base">
            In the words of the people and organisations we work with.
          </p>
        </motion.header>

        {/* Single carousel surface — no sticky or scroll-lock behaviour. */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client stories"
          onMouseEnter={() => { if (TESTIMONIAL_CONFIG.pauseOnHover) setHovered(true); }}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocusWithin(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
          }}
          className="grid min-w-0 overflow-hidden rounded-[20px] bg-[#101914] text-[#F5F2EC] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.8fr)] lg:rounded-[28px]"
        >
          <div className="relative isolate flex min-w-0 flex-col px-6 py-7 sm:px-10 sm:py-10 lg:px-12 lg:py-12 xl:px-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,#29382e_0%,transparent_65%)]" />
            <div className="flex items-center justify-between gap-3">
              <Quote aria-hidden="true" size={43} strokeWidth={1.25} className="text-[#E5A9BC]" />
              <span className="font-mono text-xs tabular-nums tracking-widest text-white/55">{pad(active + 1)} / {pad(count)}</span>
            </div>

            {/* All quotes share the same grid cell. The longest reserves space,
                preventing the carousel from jumping as the text changes. */}
            <div className="mt-8 grid min-w-0 sm:mt-10" aria-live={running ? "off" : "polite"} aria-atomic="true">
              {items.map((item, i) => (
                <motion.figure
                  key={`${item.company}-${i}`}
                  aria-hidden={i !== active}
                  initial={false}
                  animate={{ opacity: i === active ? 1 : 0, y: reduce || i === active ? 0 : 9 }}
                  transition={{ duration: reduce ? 0 : TESTIMONIAL_CONFIG.transitionSeconds, ease: EASE }}
                  className={`col-start-1 row-start-1 flex min-w-0 flex-col ${i === active ? "relative z-10" : "pointer-events-none select-none"}`}
                >
                  <blockquote className="break-words font-display text-[clamp(1.15rem,2.15vw,1.85rem)] font-normal leading-[1.55] tracking-[-0.022em]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 sm:mt-10">
                    <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5A9BC]/45 bg-[#8A1538]/20 text-sm font-medium uppercase text-[#E5A9BC]">
                      {item.company.trim().slice(0, 1) || "P"}
                    </span>
                    <div className="min-w-0">
                      <p className="break-words text-sm font-semibold text-[#F5F2EC] sm:text-base">{item.company}</p>
                      {item.role && <p className="mt-1 text-xs leading-5 text-white/60">{item.role}</p>}
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>

            <div className="mt-auto pt-10 sm:pt-12">
              {/* Timeline segments double as direct slide selection. */}
              {count > 1 && (
                <div className="flex gap-2" aria-label="Choose a testimonial">
                  {items.map((item, i) => (
                    <button
                      key={`${item.company}-${i}`}
                      type="button"
                      onClick={() => select(i)}
                      aria-label={`Read testimonial from ${item.company}`}
                      aria-pressed={active === i}
                      className="group flex min-h-8 min-w-0 flex-1 items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A9BC]"
                    >
                      <span className={`relative block h-[3px] w-full overflow-hidden rounded-full ${i === active ? "bg-[#E5A9BC]/35" : "bg-white/20 group-hover:bg-white/35"}`}>
                        {i < active && <span className="absolute inset-0 bg-[#E5A9BC]/70" />}
                        {i === active && (
                          <motion.span
                            className="absolute inset-0 origin-left rounded-full bg-[#E5A9BC]"
                            style={{ scaleX: reduce ? 1 : progress }}
                          />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">Trusted relationships</p>
                {count > 1 && (
                  <div className="flex items-center gap-2">
                    {!reduce && (
                      <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Resume automatic testimonials" : "Pause automatic testimonials"} className={controlClass}>
                        {paused ? <Play size={16} /> : <Pause size={16} />}
                      </button>
                    )}
                    <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial" className={controlClass}><ArrowLeft size={18} /></button>
                    <button type="button" onClick={() => move(1)} aria-label="Next testimonial" className={controlClass}><ArrowRight size={18} /></button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stable photo panel. Optional per-testimonial photos are deliberately
              not used: the supplied workerImage keeps the brand visual consistent. */}
          <figure className="relative isolate min-h-[260px] overflow-hidden bg-[#35463B] sm:min-h-[360px] lg:min-h-[540px]">
            <motion.div
              initial={reduce ? false : { scale: 1.045 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: reduce ? 0 : 1.2, ease: EASE }}
              className="absolute inset-0"
            >
              <WorkforcePhoto key={workerImage} src={workerImage || ""} />
            </motion.div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#101914]/90 via-[#101914]/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <div className="mb-4 h-[2px] w-10 bg-[#E5A9BC]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/75">Pigeon Engineering</p>
              <p className="mt-2 font-display text-2xl leading-tight tracking-[-0.035em] text-white sm:text-3xl">People behind the work.</p>
            </figcaption>
          </figure>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-b border-[#101914]/15 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-[#101914]/65">Looking for a dependable engineering, manpower or facilities partner in Qatar?</p>
          <Link href="/contact" className="group inline-flex shrink-0 items-center gap-3 self-start text-sm font-semibold text-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538] sm:self-auto">
            Work with us
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8A1538]/30 transition-colors group-hover:bg-[#8A1538] group-hover:text-white">
              <ArrowUpRight size={17} strokeWidth={1.7} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
