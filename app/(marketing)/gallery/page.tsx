"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionStyle } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PageHeader } from "@/components/site/animated";

const CATEGORIES = [
  "Employee Welfare",
  "Successful Projects",
  "Oil & Gas",
  "Hospitality",
  "Training & Development",
  "Employee Refreshment & Engagement",
] as const;

type Category = (typeof CATEGORIES)[number];
type Filter = "All" | Category;
type Photo = { src: string; alt: string; category?: Category };

// All existing assets are retained. Assign a category only when it accurately
// describes the photograph. Uncategorized photos still appear in the All view.
// Add verified photos for the remaining categories here, e.g.:
// { src: "/images/gallery/welfare-01.jpg", alt: "Employee welfare event", category: "Employee Welfare" },
const photos: readonly Photo[] = [
  { src: "/images/al-bayt.jpg", alt: "Al Bayt Stadium", category: "Successful Projects" },
  { src: "/images/lusail.jpg", alt: "Lusail City", category: "Successful Projects" },
  { src: "/images/metro.jpg", alt: "Doha Metro", category: "Successful Projects" },
  { src: "/image/Civil & MEP Works.jpg.jpeg", alt: "Civil & MEP Works" },
  { src: "/image/Construction Works.jpg.jpeg", alt: "Construction Works" },
  { src: "/image/Technical Manpower .jpg.jpeg", alt: "Technical Manpower" },
  { src: "/image/Cleaning, Hospitality.jpg.jpeg", alt: "Cleaning & Hospitality", category: "Hospitality" },
  { src: "/image/HR Staffing.jpg.jpeg", alt: "HR & Staffing" },
  { src: "/image/Security Services.jpg.jpeg", alt: "Security Services" },
];

// Scroll parallax controls. Increase travel for stronger opposite movement.
const GALLERY_CONFIG = {
  // 3D entrance: the whole photo wall starts tilted, then becomes flat.
  tiltDegrees: 52, // Higher = more dramatic floor-like perspective.
  startScale: 0.82, // Smaller = narrower far edge of the gallery.
  tiltStart: "start 62%", // Start straightening when gallery top reaches 62% of viewport.
  tiltEnd: "start 10%", // Finish straightening near the top of the viewport.
  perspectiveRatio: 2.0, // Higher = gentler perspective distortion.
  minPerspective: 1500, // Minimum perspective distance (px).
  travel: 64, // Maximum displacement of each column, in pixels.
  stiffness: 65, // Lower = softer, slower response.
  damping: 25, // Higher = less bounce.
  mass: 0.8,
} as const;

// Keep the original column-first photo order, balancing smaller filtered sets.
function splitColumns(items: readonly Photo[]) {
  const count = Math.min(3, items.length);
  if (!count) return [];
  let offset = 0;
  return Array.from({ length: count }, (_, index) => {
    const size = Math.floor(items.length / count) + (index < items.length % count ? 1 : 0);
    const column = items.slice(offset, offset + size);
    offset += size;
    return column;
  });
}

const FILTERS: readonly Filter[] = ["All", ...CATEGORIES];
const filterCounts = Object.fromEntries(FILTERS.map((filter) => [
  filter, filter === "All" ? photos.length : photos.filter((photo) => photo.category === filter).length,
]));

export default function PhotoGalleryPage() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  const [perspective, setPerspective] = useState<number>(GALLERY_CONFIG.minPerspective);
  const [filter, setFilter] = useState<Filter>("All");
  const filteredPhotos = useMemo(() => filter === "All" ? photos : photos.filter((photo) => photo.category === filter), [filter]);
  const columns = useMemo(() => splitColumns(filteredPhotos), [filteredPhotos]);
  const animateGallery = desktop && !reduceMotion && columns.length === 3;
  const [heroImage, setHeroImage] = useState(photos[0].src);

useEffect(() => {
  const randomIndex = Math.floor(Math.random() * photos.length);
  setHeroImage(photos[randomIndex].src);
}, []);

  // Do not tilt or translate the compact mobile/tablet grid.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Measure the untransformed plane, so perspective remains safe even when
  // photos have different aspect ratios or the viewport is very wide.
  useEffect(() => {
    const plane = planeRef.current;
    if (!plane) return;
    const measure = () => {
      setPerspective(Math.max(GALLERY_CONFIG.minPerspective,
        Math.ceil(plane.offsetHeight * GALLERY_CONFIG.perspectiveRatio)));
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(plane);
    return () => observer.disconnect();
  }, []);

  // Separate the entrance tilt from the ongoing column parallax. Both
  // measure a stationary wrapper rather than the transformed photo wall.
  const { scrollYProgress: tiltProgress } = useScroll({
    target: galleryRef,
    offset: [GALLERY_CONFIG.tiltStart, GALLERY_CONFIG.tiltEnd],
  });
  const smoothTilt = useSpring(tiltProgress, {
    stiffness: GALLERY_CONFIG.stiffness,
    damping: GALLERY_CONFIG.damping,
    mass: GALLERY_CONFIG.mass,
  });
  const rotateX = useTransform(smoothTilt, [0, 1], [GALLERY_CONFIG.tiltDegrees, 0]);
  const planeScale = useTransform(smoothTilt, [0, 1], [GALLERY_CONFIG.startScale, 1]);
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: GALLERY_CONFIG.stiffness,
    damping: GALLERY_CONFIG.damping,
    mass: GALLERY_CONFIG.mass,
  });
  const up = useTransform(smoothProgress, [0, 1], [GALLERY_CONFIG.travel, -GALLERY_CONFIG.travel]);
  const down = useTransform(smoothProgress, [0, 1], [-GALLERY_CONFIG.travel, GALLERY_CONFIG.travel]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const photo = filteredPhotos[active];
  const total = filteredPhotos.length;

  const openPhoto = (index: number, trigger: HTMLButtonElement) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open || !filteredPhotos[index]) return;
    triggerRef.current = trigger;
    setActive(index);
    dialog.showModal();
    setIsOpen(true);
  };

  const closePhoto = () => dialogRef.current?.close();
  const navigate = (direction: number) => {
    if (total > 1) setActive((current) => (current + direction + total) % total);
  };

  // Only lock page scrolling while the native modal is open.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  return (
    <main className="bg-[#F5F2EC] text-[#101914]">
      <PageHeader
        title="Gallery"
        subtitle="A glimpse into our projects, people and services across Qatar."
        breadcrumb="Gallery"
        bgImage={heroImage}
      />

      {/* A quiet editorial introduction, with breathing room after PageHeader. */}
      <section aria-labelledby="gallery-heading" className="px-5 pb-6 pt-12 sm:px-8 md:pb-8 md:pt-20 lg:px-12">
        <div className="container-pigeon">
          <div className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538]">
            <span aria-hidden="true" className="h-px w-8 bg-[#8A1538]" />
            Through our lens
          </div>
          <div className="flex flex-col gap-5 border-b border-[#101914]/15 pb-7 md:flex-row md:items-end md:justify-between">
            <h2 id="gallery-heading" className="font-display text-[clamp(2.3rem,5vw,4.8rem)] font-medium leading-[1.05] tracking-[-0.05em]">
              Our work, <span className="text-[#8A1538]">in pictures.</span>
            </h2>
            <p className="max-w-sm text-sm leading-7 text-[#101914]/65 sm:text-base">
              The people, projects and everyday moments behind Pigeon Engineering.
            </p>
          </div>

          {/* Category filters wrap on every screen; no horizontal page overflow. */}
          <div className="mt-6 flex min-w-0 flex-col gap-4 sm:mt-8">
            <div role="group" aria-label="Filter gallery by category" className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-2.5">
              {FILTERS.map((category) => {
                const selected = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selected}
                    aria-controls="gallery-results"
                    onClick={() => {
                      if (filter === category) return;
                      setActive(0);
                      setFilter(category);
                    }}
                    className={`inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border px-3.5 py-2.5 text-left text-xs font-medium leading-snug transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538] sm:px-4 sm:text-sm ${selected ? "border-[#8A1538] bg-[#8A1538] text-white" : "border-[#101914]/15 bg-transparent text-[#101914]/75 hover:border-[#8A1538] hover:text-[#8A1538]"}`}
                  >
                    <span className="min-w-0 break-words">{category === "All" ? "All Photos" : category}</span>
                    <span aria-hidden="true" className={`shrink-0 tabular-nums text-[10px] ${selected ? "text-white/75" : "text-[#101914]/50"}`}>{filterCounts[category]}</span>
                  </button>
                );
              })}
            </div>
            <p role="status" className="text-xs text-[#101914]/60">
              {total} {total === 1 ? "photograph" : "photographs"} · {filter === "All" ? "All categories" : filter}
            </p>
          </div>
        </div>
      </section>

      {/* The stationary wrapper controls scroll progress and perspective.
          Only the inner plane rotates; no sticky section or wheel interception. */}
      <section id="gallery-results" aria-label="Photo gallery" className="overflow-x-clip px-3 pb-12 sm:px-4 md:pb-20">
        <div
          ref={galleryRef}
          className="relative"
          style={animateGallery ? { perspective: `${perspective}px`, perspectiveOrigin: "50% 0%" } : undefined}
        >
          <motion.div
            ref={planeRef}
            style={{
              "--gallery-travel": `${animateGallery ? GALLERY_CONFIG.travel : 0}px`,
              rotateX: animateGallery ? rotateX : 0,
              scale: animateGallery ? planeScale : 1,
              transformOrigin: "50% 0%",
            } as MotionStyle}
            className={`mx-auto grid w-full min-w-0 grid-cols-1 items-start gap-2 sm:gap-3 lg:py-[var(--gallery-travel)] ${columns.length === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : columns.length === 2 ? "max-w-6xl sm:grid-cols-2" : "max-w-3xl"}`}
          >
          {total === 0 && (
            <div className="flex min-h-[180px] flex-col items-center justify-center gap-3 border border-[#101914]/10 px-5 py-10 text-center sm:min-h-[220px]">
              <h3 className="font-display text-2xl font-medium">No photographs yet</h3>
              <p className="max-w-md text-sm leading-6 text-[#101914]/65">Photos for this category will appear here when available.</p>
              <button type="button" onClick={() => { setFilter("All"); setActive(0); }} className="min-h-11 px-3 text-sm font-medium text-[#8A1538] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8A1538]">View all photos</button>
            </div>
          )}
          {columns.map((column, columnIndex) => (
            <motion.div
              key={columnIndex}
              style={{ y: animateGallery ? (columnIndex === 1 ? down : up) : 0 }}
              className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-3"
            >
              {column.map((item) => {
                const index = filteredPhotos.indexOf(item);
                return (
                  <button
                    key={`${filter}-${item.src}`}
                    type="button"
                    onClick={(event) => openPhoto(index, event.currentTarget)}
                    aria-label={`Open photograph: ${item.alt}`}
                    aria-haspopup="dialog"
                    className="group relative block min-w-0 w-full cursor-zoom-in self-start overflow-hidden rounded-md bg-[#EDE8DF] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538]"
                  >
                    {/* Original aspect ratios are preserved. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={encodeURI(item.src)}
                      alt={item.alt}
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="block h-auto w-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.015]"
                      style={{ aspectRatio: "auto 16 / 9" }}
                    />
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                  </button>
                );
              })}
            </motion.div>
          ))}
          </motion.div>
        </div>
      </section>

      {/* Native dialog: top layer, focus trap and Escape support, no portal needed. */}
      <dialog
        ref={dialogRef}
        aria-label="Full-size photo viewer"
        data-lenis-prevent="true"
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden border-0 bg-[#101914] p-0 text-[#F5F2EC] backdrop:bg-[#101914]/95"
        onClose={() => {
          setIsOpen(false);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            navigate(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="flex h-full min-h-0 flex-col px-3 py-3 sm:px-8 sm:py-6">
          <header className="flex shrink-0 items-center justify-between gap-4">
            <span aria-live="polite" className="text-sm tabular-nums text-white/70">
              {String(total ? active + 1 : 0).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button type="button" onClick={closePhoto} aria-label="Close photo viewer" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-[#101914] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              <X size={23} strokeWidth={1.5} />
            </button>
          </header>

          <div className="flex min-h-0 flex-1 items-center justify-center py-4" onClick={(event) => { if (event.target === event.currentTarget) closePhoto(); }}>
            {isOpen && photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={photo.src} src={encodeURI(photo.src)} alt={photo.alt} className="block h-auto max-h-full w-auto max-w-full rounded-sm object-contain" />
            )}
          </div>

          <footer className="flex shrink-0 items-center justify-between gap-3">
            <button type="button" onClick={() => navigate(-1)} disabled={total <= 1} aria-label="Previous photograph" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 disabled:cursor-not-allowed disabled:opacity-30 transition-colors hover:bg-white hover:text-[#101914] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              <ChevronLeft size={23} strokeWidth={1.5} />
            </button>
            <p aria-live="polite" className="min-w-0 break-words text-center text-sm text-white/80 sm:text-base">{photo?.alt}</p>
            <button type="button" onClick={() => navigate(1)} disabled={total <= 1} aria-label="Next photograph" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 disabled:cursor-not-allowed disabled:opacity-30 transition-colors hover:bg-white hover:text-[#101914] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              <ChevronRight size={23} strokeWidth={1.5} />
            </button>
          </footer>
        </div>
      </dialog>
    </main>
  );
}
