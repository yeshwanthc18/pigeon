"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";

/* ── ANIMATION SETTINGS: edit these to change speed and spacing ── */
const ORBIT_CONFIG = {
  duration: 34, // Seconds per revolution. Increase to slow down ALL orbits.
  depthScale: 0.19, // 0 = constant size; higher = stronger 3D depth.
  backOpacity: 0.58, // Opacity of photos on the far side of the orbit.
  speedMultipliers: [1, 0.86, 1.12], // Individual ring speeds, same direction.
  cardWidth: "clamp(60px, 11.5%, 152px)", // Width of the orbiting photo cards.
} as const;

// Each ring has two images on opposite sides. Values are % of stage size.
const RINGS = [
  { x: 50, y: 33, rx: 35, ry: 11 },
  { x: 50, y: 51, rx: 39, ry: 14 },
  { x: 50, y: 71, rx: 36, ry: 12 },
] as const;

type OrbitPhoto = { src: string; alt: string };
type PigeonOrbitSectionProps = {
  centerImage?: string;
  centerAlt?: string;
  transparentCenter?: boolean;
  photos?: readonly OrbitPhoto[];
};

// Existing assets from the Pigeon Engineering site; replace these freely.
const DEFAULT_PHOTOS: readonly OrbitPhoto[] = [
  { src: "/images/al-bayt.jpg", alt: "Al Bayt Stadium" },
  { src: "/images/metro.jpg", alt: "Doha Metro infrastructure" },
  { src: "/images/construction.png", alt: "Construction and engineering" },
  { src: "/images/lusail.jpg", alt: "Lusail City development" },
  { src: "/images/Resource.png", alt: "Project resources and workforce" },
  { src: "/images/Delivery.png", alt: "Project delivery" },
];

const PHASES = [
  0.28,
  Math.PI + 0.28,
  1.03,
  Math.PI + 1.03,
  2.13,
  Math.PI + 2.13,
];
const TAU = Math.PI * 2;

function pose(index: number, elapsed: number) {
  const ringIndex = Math.floor(index / 2);
  const ring = RINGS[ringIndex];
  const angle =
    PHASES[index] +
    (elapsed / ORBIT_CONFIG.duration) *
      TAU *
      ORBIT_CONFIG.speedMultipliers[ringIndex];
  const depth = Math.sin(angle);
  const front = depth >= 0;
  return {
    left: `${ring.x + ring.rx * Math.cos(angle)}%`,
    top: `${ring.y + ring.ry * depth}%`,
    transform: `translate(-50%, -50%) scale(${1 - ORBIT_CONFIG.depthScale / 2 + (depth * ORBIT_CONFIG.depthScale) / 2})`,
    opacity: front ? 1 : 1 + depth * (1 - ORBIT_CONFIG.backOpacity),
    zIndex: (front ? 30 : 2) + Math.round((depth + 1) * 4),
  };
}

// Local and remote images work without adding Next.js image-domain rules.
// Missing or blank paths never become empty src attributes.
function Photo({
  src,
  alt,
  className = "",
}: OrbitPhoto & { className?: string }) {
  const [failed, setFailed] = useState(false);
  const validSrc = typeof src === "string" ? src.trim() : "";
  if (!validSrc || failed)
    return (
      <span
        role="img"
        aria-label={alt}
        className={`block bg-[#D9D3C9] ${className}`}
      />
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={validSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function PigeonOrbitSection({
  centerImage = "/images/pigeon1.png",
  centerAlt = "Pigeon Engineering professional",
  transparentCenter = false,
  photos = DEFAULT_PHOTOS,
}: PigeonOrbitSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const elapsedRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);

  // Keep exactly six slots for a balanced arrangement; blank paths are ignored.
  const valid = photos.filter(
    (photo) => typeof photo.src === "string" && photo.src.trim(),
  );
  const gallery = Array.from(
    { length: 6 },
    (_, i) => valid[i % Math.max(valid.length, 1)] ?? DEFAULT_PHOTOS[i],
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // No React re-renders on animation frames. Only update the six card elements.
    const paint = () =>
      cardRefs.current.forEach((node, i) => {
        if (!node) return;
        const p = pose(i, elapsedRef.current);
        node.style.left = p.left;
        node.style.top = p.top;
        node.style.transform = p.transform;
        node.style.opacity = String(p.opacity);
        node.style.zIndex = String(p.zIndex);
      });
    paint();
    if (paused || reduced || !visible) return;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      if (last && !document.hidden)
        elapsedRef.current += Math.min((now - last) / 1000, 0.05);
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, reduced, visible]);

  return (
    <section
      aria-label="Pigeon Engineering capabilities"
      className="overflow-x-clip bg-[#F5F2EC] px-5 py-16 text-[#101914] sm:px-8 md:py-24 lg:px-12"
    >
      <div className="container-pigeon">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#8A1538]">
              <span className="h-px w-8 bg-[#8A1538]" /> The Pigeon ecosystem
            </p>
            <h2 className="max-w-3xl font-display text-[clamp(2.5rem,5.3vw,5.4rem)] font-medium leading-[0.99] tracking-[-0.055em]">
              Connected expertise.
              <br />
              <span className="text-[#8A1538]">One shared purpose.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-[#101914]/65 sm:text-base">
            People, projects and technical capabilities working together to
            support Qatar's growth
          </p>
        </header>

        {/* Self-contained stage: no sticky positioning, global CSS or scroll locking. */}
        <div
          ref={stageRef}
          className="relative isolate mx-auto mt-8 h-[clamp(350px,58vw,640px)] max-w-[1200px] overflow-hidden rounded-[20px]  sm:mt-12 sm:rounded-[32px]"
        >
          
         

          {/* Elliptical orbit tracks. Same geometry as the photo positions. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 640"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
            fill="none"
          >
            <path
              d="M500 78V566"
              stroke="#101914"
              strokeOpacity=".10"
              strokeDasharray="3 7"
              vectorEffect="non-scaling-stroke"
            />
            {RINGS.map((ring, i) => (
              <g key={i}>
                <ellipse
                  cx={ring.x * 10}
                  cy={ring.y * 6.4}
                  rx={ring.rx * 10}
                  ry={ring.ry * 6.4}
                  stroke="#8A1538"
                  strokeOpacity={i === 1 ? 0.26 : 0.18}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <ellipse
                  cx={ring.x * 10}
                  cy={ring.y * 6.4}
                  rx={ring.rx * 10}
                  ry={ring.ry * 6.4}
                  stroke="#8A1538"
                  strokeOpacity=".14"
                  strokeWidth="1"
                  strokeDasharray="2 9"
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx={(ring.x + ring.rx) * 10}
                  cy={ring.y * 6.4}
                  r="3"
                  fill="#8A1538"
                  fillOpacity=".45"
                />
                <circle
                  cx={(ring.x - ring.rx) * 10}
                  cy={ring.y * 6.4}
                  r="3"
                  fill="#8A1538"
                  fillOpacity=".45"
                />
              </g>
            ))}
          </svg>

      
          <div className="pointer-events-none absolute bottom-[12%] left-1/2 top-[12%] z-20 w-[37%] -translate-x-1/2 sm:w-[27%]">
            <div className="absolute -inset-x-[16%] bottom-0 top-[9%] rounded-t-full border border-[#8A1538]/10" />
          
              <Photo
                key={centerImage}
                src={centerImage}
                alt={centerAlt}
                className={`h-full w-full ${transparentCenter ? "object-contain object-bottom" : "object-contain object-center"}`}
              />
            
           
          </div>

          {/* Photos orbit but stay upright; rear photos pass behind the portrait. */}
          {gallery.map((photo, i) => (
            <div
              key={i}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              style={{ width: ORBIT_CONFIG.cardWidth, ...pose(i, 0) }}
              className="pointer-events-none absolute will-change-transform"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[9px] border-[3px] border-white bg-[#D9D3C9] shadow-[0_8px_24px_rgba(16,25,20,0.18)] sm:rounded-[14px] sm:border-[4px]">
                <Photo
                  key={photo.src}
                  {...photo}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        
        
        </div>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#101914]/15 pb-6">
          <p className="text-xs text-[#101914]/55">
            Integrated capabilities. Delivered by experienced people.
          </p>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 text-sm font-medium text-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]"
          >
            Explore our work{" "}
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8A1538]/25 transition-colors group-hover:bg-[#8A1538] group-hover:text-white">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </footer>
      </div>
    </section>
  );
}
