"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Minimize2, Pause, Play } from "lucide-react";
import { services } from "@/lib/site-data";

/* EDIT ANIMATION SETTINGS HERE */
const CONFIG = {
  autoplayMs: 5500,       // Time between automatic card rotations.
  transitionSeconds: 0.65, // Card expansion / return duration.
  scrollCloseDistance: 72, // Close after scrolling this many pixels.
  imageZoom: 1.04,        // Extra photo magnification on expansion.
  stackOffsetX: 4,       // Horizontal spacing between cards (% of stage).
  stackOffsetY: 3.5,     // Vertical spacing between cards (% of stage).
  stackRotation: 0.7,    // Tilt per background card, in degrees.
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

/* Known project and service assets. Add verified achievement photos here. */
const PROJECT_PHOTOS = [
  { id: "al-bayt", image: "/images/al-bayt.jpg", title: "Al Bayt Stadium", caption: "FIFA World Cup Qatar 2022 opening venue", category: "Landmark projects" },
  { id: "lusail", image: "/images/lusail.jpg", title: "Lusail City", caption: "CP-5B & CP-3 infrastructure development", category: "Urban development" },
  { id: "metro", image: "/images/metro.jpg", title: "Doha Metro", caption: "Major station infrastructure", category: "Transport infrastructure" },
  { id: "construction", image: "/image/Construction Works.jpg.jpeg", title: "Construction works", caption: "Civil construction and infrastructure", category: "Our capabilities" },
  { id: "workforce", image: "/image/Technical Manpower .jpg.jpeg", title: "Technical workforce", caption: "Skilled people behind the work", category: "Our people" },
] as const;

// Stable anchors derived from the service route, not the array position.
function serviceId(href: string) {
  return `service-${href.replace(/^\/services\/?/, "").replace(/^\/+|\/+$/g, "").replace(/[^a-zA-Z0-9_-]+/g, "-")}`;
}

/* Set to false only if the page already contains matching service IDs. */
type WhyPigeonProps = { renderServiceDetails?: boolean };

export default function WhyPigeon({ renderServiceDetails = true }: WhyPigeonProps = {}) {
  const reduce = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduce ? 0 : 0.7, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section aria-labelledby="why-pigeon-title" className="relative bg-[#F5F2EC] py-16 text-[#101914] sm:py-20 lg:py-28">
      <div className="container-pigeon">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-20">
          <div className="min-w-0 max-w-xl">
            <motion.p {...reveal()} className="mb-6 flex items-center gap-3 text-sm font-medium text-[#8A1538]">
              <span aria-hidden="true" className="h-px w-8 bg-[#8A1538]" /> Why Pigeon
            </motion.p>
            <motion.h2 {...reveal(0.05)} id="why-pigeon-title" className="font-display text-[clamp(2.7rem,5.2vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.045em]">
              One group.<br /><span className="text-[#8A1538]">More possibilities.</span>
            </motion.h2>
            <motion.p {...reveal(0.12)} className="mt-7 max-w-lg text-sm leading-7 text-[#101914]/70 md:text-base md:leading-8">
              We bring multiple capabilities together to help businesses build, operate and grow. With experience in Qatar and a people-focused approach, Pigeon delivers integrated solutions through one connected group.
            </motion.p>

            {/* All seven divisions are automatically synced with site-data.ts. */}
            <motion.ul {...reveal(0.18)} aria-label="Our capabilities" className="mt-8 flex flex-wrap gap-2">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <li key={service.href}>
                    <a href={service.href} title={service.title} className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#101914]/15 bg-white/45 px-3.5 py-2 text-xs font-medium leading-snug text-[#101914]/80 transition-colors hover:border-[#8A1538] hover:bg-[#8A1538] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538]">
                      <Icon aria-hidden="true" size={15} strokeWidth={1.7} className="shrink-0" />
                      <span>{service.title}</span>
                      <ArrowUpRight aria-hidden="true" size={12} className="shrink-0 opacity-60" />
                    </a>
                  </li>
                );
              })}
            </motion.ul>

            <motion.div {...reveal(0.24)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/about" className="group inline-flex items-center gap-4 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]">
                Discover Pigeon
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8A1538] text-white transition-transform duration-500 motion-safe:group-hover:rotate-45"><ArrowUpRight aria-hidden="true" size={17} /></span>
              </Link>
              <Link href="/services" className="inline-flex items-center gap-2 text-sm font-medium text-[#101914]/65 hover:text-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]">Explore our capabilities <ArrowUpRight aria-hidden="true" size={16} /></Link>
            </motion.div>
          </div>

          <motion.div {...reveal(0.1)} className="min-w-0">
            <ProjectDeck />
          </motion.div>
        </div>

     
      </div>
    </section>
  );
}

function ProjectDeck() {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.15 });
  const reduce = useReducedMotion();
  const count = PROJECT_PHOTOS.length;
  const [front, setFront] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [returning, setReturning] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const duration = reduce ? 0 : CONFIG.transitionSeconds;
  const transition = { duration, ease: EASE };

  // Preserve the deck order during expansion, so the clicked card returns to
  // precisely its previous slot rather than becoming the next carousel image.
  const close = () => {
    if (expanded === null) return;
    setReturning(reduce ? null : expanded);
    setExpanded(null);
  };

  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    if (returning === null) return;
    const timer = window.setTimeout(() => setReturning(null), duration * 1000 + 40);
    return () => window.clearTimeout(timer);
  }, [returning, duration]);

  useEffect(() => {
    if (reduce || !inView || hidden || paused || hovered || focused || expanded !== null || returning !== null) return;
    const timer = window.setTimeout(() => setFront((current) => (current + 1) % count), CONFIG.autoplayMs);
    return () => window.clearTimeout(timer);
  }, [front, count, reduce, inView, hidden, paused, hovered, focused, expanded, returning]);

  useEffect(() => {
    if (expanded === null) return;
    const selected = expanded;
    const collapse = () => { setReturning(reduce ? null : selected); setExpanded(null); };
    const startX = window.scrollX;
    const startY = window.scrollY;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) collapse();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) >= CONFIG.scrollCloseDistance || Math.abs(window.scrollX - startX) >= CONFIG.scrollCloseDistance) collapse();
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") collapse(); };
    document.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded, reduce]);

  // Also reset if a smooth-scroll engine moves the section off screen.
  useEffect(() => {
    if (!inView && expanded !== null) {
      setReturning(reduce ? null : expanded);
      setExpanded(null);
    }
  }, [inView, expanded, reduce]);

  function select(index: number) {
    if (expanded === index) { close(); return; }
    setReturning(null);
    setExpanded(index);
  }

  function move(delta: number) {
    if (expanded !== null) { select((expanded + delta + count) % count); return; }
    setReturning(null);
    setFront((current) => (current + delta + count) % count);
  }

  const current = expanded ?? front;
  const controlClass = "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#101914]/15 text-[#101914] transition-colors hover:border-[#8A1538] hover:bg-[#8A1538] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538]";

  return (
    <div ref={root} aria-label="Featured project photographs" className="relative min-w-0" onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }} onPointerLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
      <div className="flex items-center justify-between gap-3 border-b border-[#101914]/15 pb-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A1538]">Selected work</p>
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-medium text-[#101914]/65 hover:text-[#8A1538]">View projects <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </div>

      {/* Stable, responsive stage. Expanding a card never changes document height. */}
      <div className="relative isolate mt-4 h-[clamp(255px,72vw,410px)] w-full sm:h-[420px] lg:h-[clamp(330px,37vw,480px)]">
        {PROJECT_PHOTOS.map((photo, i) => {
          const rank = (i - front + count) % count;
          const isExpanded = expanded === i;
          const isRaised = isExpanded || returning === i;
          const normal = {
            left: `${3 + rank * CONFIG.stackOffsetX}%`,
            top: `${18 - rank * CONFIG.stackOffsetY}%`,
            width: "78%",
            height: "76%",
            rotate: rank * CONFIG.stackRotation,
          };
          const pose = isExpanded ? { left: "1%", top: "1%", width: "98%", height: "98%", rotate: 0 } : normal;
          return (
            <motion.button
              key={photo.id}
              type="button"
              aria-label={`${isExpanded ? "Restore" : "Enlarge"} ${photo.title} photograph`}
              aria-pressed={isExpanded}
              onClick={() => select(i)}
              initial={false}
              animate={{ ...pose, opacity: expanded !== null && !isExpanded ? 0.35 : 1 }}
              transition={transition}
              style={{ zIndex: isRaised ? count + 2 : count - rank }}
              className="group absolute block overflow-hidden rounded-xl border border-white/70 bg-[#E8E1D8] text-left shadow-[0_12px_32px_-14px_rgba(16,25,20,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538] sm:rounded-2xl"
            >
              <motion.span initial={false} animate={{ scale: isExpanded && !reduce ? CONFIG.imageZoom : 1 }} transition={transition} className="absolute inset-0 block">
                <Image src={photo.image} alt="" fill sizes="(max-width: 639px) 95vw, (max-width: 1023px) 80vw, 48vw" className="object-cover" />
              </motion.span>
              {/* Only a small gradient at the bottom for caption readability. */}
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101914]/90 via-transparent to-transparent" />
              <span className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-3 text-white sm:p-5">
                <span className="min-w-0">
                  <span className="block text-[9px] font-medium uppercase tracking-[0.15em] text-white/80 sm:text-[10px]">{photo.category}</span>
                  <span className="mt-1 block font-display text-lg font-medium leading-tight tracking-[-0.025em] sm:text-2xl">{photo.title}</span>
                  {isExpanded && <span className="mt-1 block text-xs leading-5 text-white/90">{photo.caption}</span>}
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-[#101914]/25 text-white backdrop-blur-sm transition-colors group-hover:bg-[#8A1538] sm:h-10 sm:w-10">
                  {isExpanded ? <Minimize2 aria-hidden="true" size={16} /> : <Maximize2 aria-hidden="true" size={16} />}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>

    </div>
  );
}
