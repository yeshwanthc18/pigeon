"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SiteLink } from "@/components/site/site-button";
import { services } from "@/lib/site-data";

/* EDIT ANIMATION SPEED AND SIZE HERE */
const CONFIG = {
  scrollPerService: 52, // Viewport-height percentage per service. Higher = slower scroll.
  stiffness: 145,       // Lower = softer rotation.
  damping: 29,         // Higher = less bounce.
  mass: 0.75,
  imageDuration: 0.32, // Photo transition in seconds.
  headerClearance: 88, // Fixed navbar clearance in pixels.
  wheelMaxWidth: 660,  // Maximum wheel diameter in pixels.
  // Short screens keep the same layout, but use click navigation instead of pinning.
  desktopQuery: "(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)",
} as const;

// Match by route so changing the order in site-data never mismatches a photo or icon.
const SERVICE_IMAGES: Record<string, string> = {
  "/services/construction": "/image/Construction Works.jpg.jpeg",
  "/services/technical-manpower": "/image/Technical Manpower .jpg.jpeg",
  "/services/hr-staffing": "/image/HR Staffing.jpg.jpeg",
  "/services/hospitality": "/image/Cleaning, Hospitality.jpg.jpeg",
  "/services/event-management": "/image/HR Staffing.jpg.jpeg", 
  "/services/facility-management": "/image/Cleaning, Hospitality.jpg.jpeg",
  "/services/security": "/image/Security Services.jpg.jpeg",
};

const EASE = [0.22, 1, 0.36, 1] as const;
const FOCUS = -90; // Active icon rests at 9 o'clock, as in the original.
type Service = (typeof services)[number];
type Entry = { service: Service; image: string };
type Props = { serviceImages?: Record<string, string> };

function subscribeDesktop(callback: () => void) {
  const query = window.matchMedia(CONFIG.desktopQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function desktopSnapshot() { return window.matchMedia(CONFIG.desktopQuery).matches; }
function serverSnapshot() { return false; }

export default function ServicesSection({ serviceImages = {} }: Props) {
  const entries: Entry[] = services.map((service) => ({
    service,
    image: (serviceImages[service.href] ?? SERVICE_IMAGES[service.href] ?? "").trim(),
  }));
  if (!entries.length) return null;
  return <ServiceWheel entries={entries} />;
}

function ServiceWheel({ entries }: { entries: Entry[] }) {
  const track = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [fitsViewport, setFitsViewport] = useState(false);
  const desktop = useSyncExternalStore(subscribeDesktop, desktopSnapshot, serverSnapshot);
  const reduce = !!useReducedMotion();
  const [selected, setSelected] = useState(0);
  const count = entries.length;
  const last = Math.max(0, count - 1);
  const active = Math.min(last, Math.max(0, selected));
  const target = useMotionValue(0);
  const index = useSpring(target, {
    stiffness: CONFIG.stiffness,
    damping: CONFIG.damping,
    mass: CONFIG.mass,
  });
  const step = 360 / count;
  const ringRotate = useTransform(index, (p) => FOCUS - p * step);
  const progressBar = useTransform(index, (p) => last ? Math.max(0, Math.min(1, p / last)) : 1);
  const canPin = desktop && !reduce && count > 1;
  const pinned = canPin && fitsViewport;

  // Measure the actual content, not just the viewport breakpoint. If the
  // content is taller than the available screen, keep normal document flow.
  // A scrolling/clipping ancestor also prevents viewport-relative sticky.
  useEffect(() => {
    if (!canPin) {
      setFitsViewport(false);
      return;
    }
    const grid = gridRef.current;
    const section = track.current;
    if (!grid || !section) return;
    const measure = () => {
      let blocked = false;
      for (let parent = section.parentElement; parent && parent !== document.body && parent !== document.documentElement; parent = parent.parentElement) {
        if (/^(auto|scroll|hidden|overlay)$/.test(getComputedStyle(parent).overflowY)) {
          blocked = true;
          break;
        }
      }
      const available = window.innerHeight - CONFIG.headerClearance;
      setFitsViewport(!blocked && grid.getBoundingClientRect().height <= available + 0.5);
    };
    measure();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(grid);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [canPin]);

  // Both scrolling and click navigation use exactly the same geometry.
  const getGeometry = useCallback(() => {
    const section = track.current;
    const panel = panelRef.current;
    if (!section || !panel) return null;
    const rect = section.getBoundingClientRect();
    const range = rect.height - panel.getBoundingClientRect().height;
    if (range <= 0) return null;
    return { range, distance: CONFIG.headerClearance - rect.top };
  }, []);

  const updateFromScroll = useCallback(() => {
    const geometry = getGeometry();
    if (!geometry) return;
    const progress = Math.max(0, Math.min(1, geometry.distance / geometry.range));
    // Each service owns an equal scroll segment. The first and last have
    // a half-segment dwell, so the last item is reached before unpinning.
    const raw = Math.max(0, Math.min(last, progress * count - 0.5));
    const base = Math.floor(raw);
    const t = Math.max(0, Math.min(1, (raw - base - 0.15) / 0.7));
    const position = Math.min(last, base + t * t * (3 - 2 * t));
    target.set(position);
    // Content follows scroll position, not a lagging spring value.
    setSelected(Math.max(0, Math.min(last, Math.round(raw))));
  }, [getGeometry, count, last, target]);

  useEffect(() => {
    if (!pinned) return;
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateFromScroll();
      });
    };
    updateFromScroll();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    if (track.current) observer?.observe(track.current);
    if (panelRef.current) observer?.observe(panelRef.current);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pinned, updateFromScroll]);

  useEffect(() => {
    if (!pinned) target.set(active);
  }, [pinned, active, target]);

  const goTo = useCallback((i: number) => {
    const next = Math.max(0, Math.min(last, i));
    if (!pinned) {
      setSelected(next);
      target.set(next);
      return;
    }
    const geometry = getGeometry();
    if (!geometry) return;
    const destination = window.scrollY - geometry.distance + ((next + 0.5) / count) * geometry.range;
    // Jump to the chosen scroll stop; the wheel still animates via its
    // spring. Avoid competing native smooth-scroll animations with Lenis.
    window.scrollTo({ top: Math.max(0, destination), behavior: "instant" });
    updateFromScroll();
  }, [pinned, last, count, target, getGeometry, updateFromScroll]);

  const current = entries[active];
  const staticRotation = FOCUS - active * step;

  return (
    <section
      ref={track}
      aria-label="Our services"
      className="relative bg-[#F5F2EC] text-[#101914]"
    >
      <div
        ref={panelRef}
        className={`flex items-center ${pinned ? "sticky" : "relative"}`}
        style={pinned ? { top: CONFIG.headerClearance, minHeight: `calc(100vh - ${CONFIG.headerClearance}px)` } : undefined}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_50%,#EDE7DB_0%,transparent_70%)]" />

        <div ref={gridRef} className="container-pigeon relative grid w-full min-w-0 items-center gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 lg:py-6">
          {/* ORIGINAL LEFT SIDE: heading, service details, progress and CTA */}
          <div className="relative z-10 min-w-0 max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#8A1538]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#8A1538]">What we do</span>
            </div>
            <h2 className="mt-5 text-[clamp(2rem,4.2vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.04em]">
              {count === 7 ? "Seven" : count} services.<br />
              <span className="text-[#101914]/55">One company to call.</span>
            </h2>

            {/* Stack invisible panels to reserve the longest description's height.
                Hidden panels cannot receive focus or pointer events. */}
            <div className="mt-7 grid min-w-0 sm:mt-8" aria-live={pinned ? "off" : "polite"}>
              {entries.map(({ service }, i) => {
                const selected = i === active;
                return (
                  <motion.div
                    key={service.href}
                    aria-hidden={!selected}
                    initial={false}
                    animate={{ opacity: selected ? 1 : 0, y: reduce || selected ? 0 : 10 }}
                    transition={{ duration: reduce ? 0 : 0.22, ease: EASE }}
                    className={`relative col-start-1 row-start-1 min-w-0 ${selected ? "z-10" : "pointer-events-none select-none"}`}
                  >
                    <p className="text-sm font-medium text-[#8A1538]">{service.short || service.title}</p>
                    <h3 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.03em] sm:text-3xl">{service.title}</h3>
                    <p className="mt-4 max-w-md text-sm leading-7 text-[#101914]/65 sm:text-base sm:leading-8">{service.description}</p>
                    <Link href={service.href || "/services"} tabIndex={selected ? 0 : -1}
                      className="group mt-5 inline-flex items-center gap-2 border-b border-[#101914] pb-1 text-sm font-medium transition-colors hover:border-[#8A1538] hover:text-[#8A1538]">
                      View this service <ArrowUpRight size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
              <div className="relative h-px w-24 bg-[#101914]/15 sm:w-36 xl:w-44" aria-hidden="true">
                <motion.span style={{ scaleX: reduce ? (last ? active / last : 1) : progressBar }} className="absolute -top-px left-0 h-[2px] w-full origin-left bg-[#8A1538]" />
              </div>
              <div className="flex items-center gap-0.5" aria-label="Choose a service">
                {entries.map(({ service }, i) => (
                  <button key={service.href} type="button" onClick={() => goTo(i)} aria-label={`Go to ${service.title}`} aria-pressed={i === active}
                    className="group flex h-9 min-w-6 items-center justify-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8A1538]">
                    <span className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-5 bg-[#8A1538]" : "w-2 bg-[#101914]/25 group-hover:bg-[#8A1538]/60"}`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6"><SiteLink href="/services">Explore all services</SiteLink></div>
          </div>

          {/* ORIGINAL RIGHT SIDE: the same circular wheel, centered inside its column. */}
          <div className="relative min-w-0">
            <div
              className="relative mx-auto aspect-square w-full"
              style={{ maxWidth: canPin ? `min(${CONFIG.wheelMaxWidth}px, calc(100vh - ${CONFIG.headerClearance + 116}px))` : `min(${CONFIG.wheelMaxWidth}px, 100%)` }}
            >
              {/* Circular photo crop, kept inside the wheel. */}
              <div className="pointer-events-none absolute inset-[17%] overflow-hidden rounded-full bg-[#EDE7DB] shadow-[0_24px_65px_-38px_rgba(16,25,20,0.45)]">
                <div className="absolute inset-0">
                  <AnimatePresence initial={false} mode="sync">
                    <motion.div key={current.service.href} initial={reduce ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                      transition={{ duration: reduce ? 0 : CONFIG.imageDuration, ease: EASE }} className="absolute inset-0 flex items-center justify-center">
                      <ServicePhoto entry={current} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Seven icons automatically follow the updated services array. */}
              <motion.div style={{ rotate: reduce ? staticRotation : ringRotate }} className="pointer-events-none absolute inset-0 will-change-transform">
                {entries.map(({ service }, i) => (
                  <WheelIcon key={service.href} service={service} angle={i * step} isActive={i === active}
                    ringRotate={ringRotate} staticRotation={staticRotation} reduce={reduce} onSelect={() => goTo(i)} />
                ))}
              </motion.div>
            </div>
         
          </div>
        </div>
      </div>
      {/* The spacer is in normal flow and is covered by the pinned panel
          during scrolling. It disappears completely on non-pinned devices. */}
      {pinned && <div aria-hidden="true" style={{ height: `${count * CONFIG.scrollPerService}vh` }} />}
    </section>
  );
}

function ServicePhoto({ entry }: { entry: Entry }) {
  const [failed, setFailed] = useState(false);
  const Icon = entry.service.icon;
  if (!entry.image || failed) {
    return <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center text-[#8A1538]"><Icon aria-hidden="true" className="h-10 w-10 sm:h-14 sm:w-14" /><span className="text-[10px] font-medium leading-tight sm:text-xs">{entry.service.title}</span></div>;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={entry.image} alt={entry.service.title} decoding="async" loading="lazy" draggable={false} onError={() => setFailed(true)} className="block h-full w-full object-cover object-center" />
  );
}

function WheelIcon({ service, angle, isActive, ringRotate, staticRotation, reduce, onSelect }: {
  service: Service;
  angle: number;
  isActive: boolean;
  ringRotate: MotionValue<number>;
  staticRotation: number;
  reduce: boolean;
  onSelect: () => void;
}) {
  const Icon = service.icon;
  const counterRotate = useTransform(ringRotate, (r) => -(r + angle));
  return (
    <div className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
      {/* Use a safe radial inset: even the selected icon stays inside the wheel. */}
      <div className="absolute left-1/2 top-[10.5%] -translate-x-1/2 -translate-y-1/2">
        <motion.div style={{ rotate: reduce ? -(staticRotation + angle) : counterRotate }}>
          <motion.button type="button" onClick={onSelect} aria-label={service.title} title={service.title} aria-pressed={isActive}
            initial={false} animate={{ scale: isActive ? 1.1 : 0.92 }}
            transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
            className={`pointer-events-auto flex h-[clamp(44px,5vw,64px)] w-[clamp(44px,5vw,64px)] items-center justify-center rounded-full text-white shadow-[0_10px_25px_-12px_rgba(16,25,20,0.6)] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538] ${isActive ? "bg-[#8A1538]" : "bg-[#101914] hover:bg-[#8A1538]"}`}>
            <Icon aria-hidden="true" className="h-[18px] w-[18px] sm:h-[23px] sm:w-[23px]" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
