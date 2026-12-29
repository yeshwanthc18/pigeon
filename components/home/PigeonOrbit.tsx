"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type ComponentType, type CSSProperties } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { ArrowUpRight, BriefcaseBusiness, ChevronDown, Pause, Play, X } from "lucide-react";
import type { Job } from "@/lib/recruitment-types";
import { services as siteServices } from "@/lib/site-data";

/* ─── EDIT ANIMATION AND VIDEO SETTINGS HERE ─── */
const ORBIT_CONFIG = {
  duration: 44, // Seconds per revolution. Higher = slower.
  speedMultipliers: [1, -0.82, 0.94], // Negative = opposite direction.
  depthScale: 0.08, // Size variation between front and rear.
  backOpacity: 0.93, // Keep names readable throughout the orbit.
  labelWidth: "clamp(148px, 20%, 220px)",
  jobsRefreshMs: 60_000, // Refresh data only while this section is visible.
  jobsTimeoutMs: 15_000,
  videoWidth: "76%", // Desktop video width; increase to enlarge the bird.
  videoScale: 1.15, // Zoom the bird without adding a background.
  keyResolution: 720, // Maximum canvas processing width in pixels.
  keyTolerance: 28, // Increase if the flat video background remains visible.
  keySoftness: 36, // Feather the edges of the extracted bird.
  keyFPS: 24, // Canvas processing frame rate (orbit still runs at display FPS).
} as const;

// Invisible, separated elliptical paths. No SVG tracks or background circles.
// Vertical spacing leaves room for two-line service names.
const RINGS = [
  { x: 50, y: 22, rx: 34, ry: 8, phase: 0.2 },
  { x: 50, y: 50, rx: 36, ry: 9, phase: 1.0 },
  { x: 50, y: 78, rx: 34, ry: 8, phase: 2.1 },
] as const;
const TAU = Math.PI * 2;

type OrbitService = {
  name: string;
  href: string;
  icon?: ComponentType<{ className?: string }>;
  department?: string; // Optional override for a custom service.
};
type RGB = readonly [number, number, number];
type PigeonOrbitSectionProps = {
  videoSrc: string;
  poster?: string; // Prefer a transparent PNG for the fallback.
  videoBlendMode?: "key" | "multiply" | "normal";
  keyColor?: RGB;
  services?: readonly OrbitService[];
  /** Retained for compatibility; tracks are intentionally never drawn. */
  showTracks?: boolean;
};

// Single source of truth: names, routes and icons follow site-data.ts.
const DEFAULT_SERVICES: readonly OrbitService[] = siteServices.map((service) => ({
  name: service.title,
  href: service.href,
  icon: service.icon,
}));

// Strapi returns these public department labels; match by route, not array order.
const DEPARTMENT_BY_ROUTE: Readonly<Record<string, string>> = {
  "/services/construction": "Civil Construction Works",
  "/services/technical-manpower": "Technical Workforce Solutions",
  "/services/hr-staffing": "Staffing Solutions",
  "/services/hospitality": "Hospitality Services",
  "/services/event-management": "Event Management",
  "/services/facility-management": "Facilities Management",
  "/services/security": "Security Services",
};

type Opening = Pick<Job, "id" | "slug" | "title" | "department" | "location" |
  "vacancies" | "status" | "isUrgent" | "isFeatured" | "acceptingApplications">;
type JobsState = { status: "loading" | "ready" | "error"; jobs: Opening[] };
const normalize = (value: string) => value.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
function departmentFor(service: OrbitService) {
  return normalize(service.department || DEPARTMENT_BY_ROUTE[service.href.replace(/\/$/, "")] || service.name);
}
function jobsFor(service: OrbitService, jobs: Opening[]) {
  return jobs.filter((job) => normalize(job.department) === departmentFor(service));
}
function openingCount(jobs: Opening[]) {
  return jobs.reduce((total, job) => total + job.vacancies, 0);
}
function readJobs(payload: unknown): Opening[] {
  if (!payload || typeof payload !== "object" || !("data" in payload) || !Array.isArray(payload.data)) {
    throw new Error("Invalid recruitment response");
  }
  const jobs = new Map<string, Opening>();
  for (const raw of payload.data) {
    if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || !raw.id ||
        typeof raw.slug !== "string" || !raw.slug.trim() || typeof raw.title !== "string" ||
        typeof raw.department !== "string" || typeof raw.location !== "string" ||
        typeof raw.acceptingApplications !== "boolean" || !Number.isSafeInteger(raw.vacancies) || raw.vacancies < 0) {
      throw new Error("Invalid job record");
    }
    if (raw.acceptingApplications && raw.vacancies > 0 && ["live", "urgent", "featured"].includes(raw.status)) {
      jobs.set(raw.id, raw as Opening);
    }
  }
  const rank = (job: Opening) => job.isUrgent || job.status === "urgent" ? 0 : job.isFeatured || job.status === "featured" ? 1 : 2;
  return [...jobs.values()].sort((a, b) => rank(a) - rank(b));
}

function useOpenings(visible: boolean) {
  const [state, setState] = useState<JobsState>({ status: "loading", jobs: [] });
  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let controller: AbortController | undefined;
    let deadline: ReturnType<typeof setTimeout> | undefined;
    async function refresh() {
      controller = new AbortController();
      deadline = setTimeout(() => controller?.abort(), ORBIT_CONFIG.jobsTimeoutMs);
      try {
        const response = await fetch("/api/recruitment/jobs", {
          cache: "no-store", signal: controller.signal, headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error(`Recruitment API ${response.status}`);
        const jobs = readJobs(await response.json());
        if (!cancelled) setState({ status: "ready", jobs });
      } catch {
        if (!cancelled) setState({ status: "error", jobs: [] });
      } finally {
        clearTimeout(deadline);
        if (!cancelled) timer = setTimeout(refresh, ORBIT_CONFIG.jobsRefreshMs);
      }
    }
    void refresh();
    return () => { cancelled = true; controller?.abort(); clearTimeout(timer); clearTimeout(deadline); };
  }, [visible]);
  return state;
}

type PanelPosition = { left: number; top: number; width: number; maxHeight: number };
function panelPosition(anchor: HTMLElement): PanelPosition {
  const r = anchor.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const width = Math.min(350, vw - 24);
  const maxHeight = Math.min(440, vh - 24);
  const gap = 10;
  // On small devices use a stable bottom panel; on desktop prefer a side of the trigger.
  if (vw < 1024) return { left: (vw - width) / 2, top: Math.max(12, vh - maxHeight - 12), width, maxHeight };
  const right = r.right + gap;
  const left = r.left - width - gap;
  const x = right + width <= vw - 12 ? right : left >= 12 ? left : Math.min(vw - width - 12, Math.max(12, r.left));
  const y = Math.max(12, Math.min(r.top, vh - maxHeight - 12));
  return { left: x, top: y, width, maxHeight };
}

function OpeningLabel({ state, jobs }: { state: JobsState; jobs: Opening[] }) {
  return <span className="mt-1 block text-[10px] font-medium leading-tight opacity-80">
    {state.status === "loading" ? "Checking openings…" : state.status === "error" ? "View careers" : `${openingCount(jobs)} ${openingCount(jobs) === 1 ? "opening" : "openings"}`}
  </span>;
}

function pose(index: number, count: number, elapsed: number) {
  const ringIndex = index % RINGS.length;
  const ring = RINGS[ringIndex];
  const slot = Math.floor(index / RINGS.length);
  const slots = Math.floor((count - 1 - ringIndex) / RINGS.length) + 1;
  const angle = ring.phase + (slot / slots) * TAU +
    (elapsed / ORBIT_CONFIG.duration) * TAU * ORBIT_CONFIG.speedMultipliers[ringIndex];
  const depth = Math.sin(angle);
  return {
    left: `${ring.x + ring.rx * Math.cos(angle)}%`,
    top: `${ring.y + ring.ry * depth}%`,
    transform: `translate(-50%, -50%) scale(${1 - ORBIT_CONFIG.depthScale / 2 + depth * ORBIT_CONFIG.depthScale / 2})`,
    opacity: depth < 0 ? 1 + depth * (1 - ORBIT_CONFIG.backOpacity) : 1,
    zIndex: (depth >= 0 ? 40 : 30) + Math.round((depth + 1) * 4),
  };
}

/* ─── Unframed video with optional real alpha masking ─── */
function PigeonVideo({ source, poster, keyed, playing, keyColor }: {
  source: string;
  poster?: string;
  keyed: boolean;
  playing: boolean;
  keyColor?: RGB;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const red = keyColor?.[0], green = keyColor?.[1], blue = keyColor?.[2];

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;
    if (playing) {
      video.muted = true;
      void video.play().catch(() => { /* Autoplay may be blocked; retain the still frame. */ });
    } else video.pause();
    return () => video.pause();
  }, [playing, failed]);

  useEffect(() => {
    if (!keyed || failed) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    // Read pixels from a private buffer; never flash the original opaque video.
    const buffer = document.createElement("canvas");
    const ctx = buffer.getContext("2d", { willReadFrequently: true });
    const output = canvas.getContext("2d");
    if (!ctx || !output) { setFailed(true); return; }
    let frame = 0;
    let stopped = false;
    let lastTime = -1;
    let lastPaint = -Infinity;
    let firstFrame = true;

    function paint() {
      if (stopped || !video || !canvas || !ctx || !output || video.readyState < 2 || !video.videoWidth) return;
      if (video.currentTime === lastTime) return;
      lastTime = video.currentTime;
      const width = Math.min(ORBIT_CONFIG.keyResolution, video.videoWidth);
      const height = Math.max(1, Math.round(width * video.videoHeight / video.videoWidth));
      try {
        if (buffer.width !== width || buffer.height !== height) {
          buffer.width = width;
          buffer.height = height;
        }
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(video, 0, 0, width, height);
        const pixels = ctx.getImageData(0, 0, width, height);
        const data = pixels.data;
        // Sample four corner patches on each frame to follow small lighting changes.
        const samples: number[][] = [];
        for (const xf of [0.04, 0.96]) for (const yf of [0.04, 0.96]) {
          const sum = [0, 0, 0];
          let n = 0;
          for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
            const x = Math.max(0, Math.min(width - 1, Math.round(width * xf) + dx));
            const y = Math.max(0, Math.min(height - 1, Math.round(height * yf) + dy));
            const offset = (y * width + x) * 4;
            sum[0] += data[offset]; sum[1] += data[offset + 1]; sum[2] += data[offset + 2]; n++;
          }
          samples.push(sum.map((v) => v / n));
        }
        const median = (channel: number) => {
          const sorted = samples.map((s) => s[channel]).sort((a, b) => a - b);
          return (sorted[1] + sorted[2]) / 2;
        };
        const br = red ?? median(0), bg = green ?? median(1), bb = blue ?? median(2);
        const low = ORBIT_CONFIG.keyTolerance;
        const high = low + ORBIT_CONFIG.keySoftness;
        for (let i = 0; i < data.length; i += 4) {
          const dr = data[i] - br, dg = data[i + 1] - bg, db = data[i + 2] - bb;
          const distance = Math.sqrt(dr * dr + dg * dg + db * db);
          if (distance <= low) { data[i + 3] = 0; continue; }
          if (distance >= high) continue;
          const t = (distance - low) / (high - low);
          const alpha = t * t * (3 - 2 * t);
          // Suppress the original background colour at feathered edges.
          if (alpha > 0.08) {
            data[i] = (data[i] - br * (1 - alpha)) / alpha;
            data[i + 1] = (data[i + 1] - bg * (1 - alpha)) / alpha;
            data[i + 2] = (data[i + 2] - bb * (1 - alpha)) / alpha;
          }
          data[i + 3] = Math.round(data[i + 3] * alpha);
        }
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width; canvas.height = height;
        }
        output.putImageData(pixels, 0, 0);
        if (firstFrame) { firstFrame = false; setReady(true); }
      } catch {
        // CORS restrictions or decoding failure: show poster, not a beige rectangle.
        stopped = true;
        cancelAnimationFrame(frame);
        setFailed(true);
      }
    }
    const tick = (now: number) => {
      if (stopped) return;
      if (now - lastPaint >= 1000 / ORBIT_CONFIG.keyFPS) {
        lastPaint = now; paint();
      }
      if (!stopped) frame = requestAnimationFrame(tick);
    };
    video.addEventListener("loadeddata", paint);
    video.addEventListener("seeked", paint);
    paint();
    if (playing && !stopped) frame = requestAnimationFrame(tick);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      video.removeEventListener("loadeddata", paint);
      video.removeEventListener("seeked", paint);
    };
  }, [keyed, playing, failed, red, green, blue]);

  const showPoster = !source || failed || !ready;
  return (
    <div className="relative h-full w-full" style={{ transform: `scale(${ORBIT_CONFIG.videoScale})` }}>
      {showPoster && poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt="Pigeon Engineering" className="absolute inset-0 h-full w-full object-contain" />
      )}
      {source && !failed && (
        <>
          <video
            ref={videoRef}
            src={source}
            crossOrigin={keyed ? "anonymous" : undefined}
            muted loop playsInline preload="auto"
            onLoadedData={() => { if (!keyed) setReady(true); }}
            onError={() => setFailed(true)}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-contain ${keyed || !ready ? "opacity-0" : "opacity-100"}`}
          />
          {keyed && <canvas ref={canvasRef} role="img" aria-label="Animated Pigeon Engineering pigeon" className={`absolute inset-0 h-full w-full object-contain ${ready ? "opacity-100" : "opacity-0"}`} />}
        </>
      )}
    </div>
  );
}

export default function PigeonOrbitSection({
  videoSrc,
  poster,
  videoBlendMode = "key",
  keyColor,
  services = DEFAULT_SERVICES,
}: PigeonOrbitSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const elapsedRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [desktop, setDesktop] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const items = useMemo(() => services.filter((item) => item.name.trim() && item.href.trim()).slice(0, 7), [services]);
  const jobsState = useOpenings(visible && !hidden);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [position, setPosition] = useState<PanelPosition | null>(null);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const activeItem = items.find((item) => item.href === activeHref);
  const activeJobs = activeItem ? jobsFor(activeItem, jobsState.jobs) : [];
  const closePanel = useCallback((restoreFocus = false) => {
    setActiveHref(null);
    setPosition(null);
    setHovered(false);
    if (restoreFocus) anchorRef.current?.focus({ preventScroll: true });
    anchorRef.current = null;
  }, []);
  function openPanel(item: OrbitService, anchor: HTMLButtonElement, focusPanel = false) {
    anchorRef.current = anchor;
    setPosition(panelPosition(anchor));
    setActiveHref(item.href);
    if (focusPanel) requestAnimationFrame(() => panelRef.current?.querySelector<HTMLButtonElement>("[data-close-openings]")?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    if (!activeHref) return;
    function outside(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (!panelRef.current?.contains(event.target) && !anchorRef.current?.contains(event.target) &&
          !(event.target instanceof Element && event.target.closest("[data-orbit-service]"))) closePanel();
    }
    function escape(event: KeyboardEvent) { if (event.key === "Escape") closePanel(true); }
    function reposition(event: Event) {
      if (event.target instanceof Node && panelRef.current?.contains(event.target)) return;
      const anchor = anchorRef.current;
      if (!anchor || !anchor.getClientRects().length) { closePanel(); return; }
      const r = anchor.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) { closePanel(); return; }
      setPosition(panelPosition(anchor));
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("scroll", reposition, { passive: true, capture: true });
    window.addEventListener("resize", reposition);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", reposition);
    };
  }, [activeHref, closePanel]);
  useEffect(() => { if (!visible && activeHref) closePanel(); }, [visible, activeHref, closePanel]);
  const count = items.length;
  const source = videoSrc?.trim() || "";
  const posterSrc = poster?.trim() || undefined;
  const playing = visible && !hidden && !paused && !reduced;
  const keyed = videoBlendMode !== "normal";

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      setReduced(preference.matches);
      setDesktop(breakpoint.matches);
      if (!breakpoint.matches) { setHovered(false); setFocused(false); }
    };
    const visibility = () => setHidden(document.hidden);
    sync(); visibility();
    preference.addEventListener("change", sync);
    breakpoint.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      preference.removeEventListener("change", sync);
      breakpoint.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const paint = () => {
      for (let i = 0; i < count; i++) {
        const node = labelRefs.current[i];
        if (!node) continue;
        const p = pose(i, count, elapsedRef.current);
        node.style.left = p.left;
        node.style.top = p.top;
        node.style.transform = p.transform;
        node.style.opacity = String(p.opacity);
        node.style.zIndex = String(items[i].href === activeHref ? 65 : p.zIndex);
      }
    };
    paint();
    if (!desktop || !playing || hovered || focused || activeHref || !count) return;
    let frame = 0;
    let last: number | null = null;
    const tick = (now: number) => {
      if (last !== null) elapsedRef.current += Math.min((now - last) / 1000, 0.05);
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [items, count, desktop, playing, hovered, focused, activeHref]);

  return (
    <section aria-label="Pigeon Engineering capabilities" className="overflow-x-clip bg-[#F5F2EC] px-5 py-16 text-[#101914] sm:px-8 md:py-20 lg:px-12">
      <div className="container-pigeon">
        <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#8A1538]">
              <span className="h-px w-8 bg-[#8A1538]" /> The Pigeon ecosystem
            </p>
            <h2 className="max-w-3xl font-display text-[clamp(2.3rem,5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.055em]">
              Connected expertise.<br />
              <span className="text-[#8A1538]">One shared purpose.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-[#101914]/65 sm:text-base">
            People, projects and technical capabilities working together to support Qatar&apos;s growth.
          </p>
        </header>

        {/* A single stage with no background SVG, arch, axis or circular guides. */}
        <div ref={stageRef} className="relative isolate mx-auto mt-6 max-w-[1200px] lg:h-[clamp(600px,53vw,680px)]">
          <div className="pointer-events-none relative mx-auto aspect-video w-full max-w-[600px] lg:absolute lg:inset-y-[4%] lg:left-1/2 lg:z-20 lg:aspect-auto lg:max-w-none lg:w-[var(--pigeon-video-width)] lg:-translate-x-1/2" style={{ "--pigeon-video-width": ORBIT_CONFIG.videoWidth } as CSSProperties}>
            {/* Width is capped by the stage; the bird has no frame or background. */}
            <div className="mx-auto h-full w-full">
              <PigeonVideo key={`${source}-${keyed}-${keyColor?.join(",") ?? "auto"}`} source={source} poster={posterSrc} keyed={keyed} playing={playing} keyColor={keyColor} />
            </div>
          </div>

          {/* Desktop: invisible ellipses; every service remains upright and clickable. */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block"
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
            }}>
            {items.map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={`${item.href}-${i}`} type="button" data-orbit-service
                  ref={(node) => { labelRefs.current[i] = node; }}
                  onPointerEnter={(event) => { if (event.pointerType === "mouse") { setHovered(true); openPanel(item, event.currentTarget); } }}
                  onPointerLeave={() => setHovered(false)}
                  onClick={(event) => openPanel(item, event.currentTarget, true)}
                  aria-expanded={activeHref === item.href} aria-controls={activeHref === item.href ? panelId : undefined}
                  style={{ width: ORBIT_CONFIG.labelWidth, ...pose(i, count, 0) }}
                  className={`group pointer-events-auto absolute flex min-h-14 items-center gap-2.5 rounded-xl border border-[#8A1538]/15 px-3 py-2.5 text-left text-[11px] font-medium leading-[1.35] shadow-[0_6px_22px_rgba(16,25,20,0.06)] transition-colors duration-300 hover:border-[#8A1538] hover:bg-[#8A1538] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538] xl:text-xs ${activeHref === item.href ? "bg-[#8A1538] text-white" : "bg-[#FAF8F4] text-[#101914]"}`}>
                  {Icon && <Icon className={`h-[17px] w-[17px] shrink-0 group-hover:text-white ${activeHref === item.href ? "text-white" : "text-[#8A1538]"}`} />}
                  <span className="min-w-0 flex-1 break-words">{item.name}<OpeningLabel state={jobsState} jobs={jobsFor(item, jobsState.jobs)} /></span>
                  <ChevronDown aria-hidden="true" size={14} className="shrink-0 opacity-70" />
                </button>
              );
            })}
          </div>

          {/* Mobile/tablet: same content, no clipped orbit or forced animation. */}
          <div className="relative mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:hidden">
            {items.map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={`${item.href}-${i}`} type="button" data-orbit-service
                  onClick={(event) => openPanel(item, event.currentTarget, true)}
                  aria-expanded={activeHref === item.href} aria-controls={activeHref === item.href ? panelId : undefined}
                  className="group flex min-h-16 items-center gap-3 rounded-xl border border-[#101914]/15 bg-[#FAF8F4] px-4 py-3 text-left text-sm font-medium leading-snug transition-colors hover:border-[#8A1538] hover:text-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8A1538]">
                  {Icon && <Icon className="h-5 w-5 shrink-0 text-[#8A1538]" />}
                  <span className="min-w-0 flex-1">{item.name}<OpeningLabel state={jobsState} jobs={jobsFor(item, jobsState.jobs)} /></span>
                  <ChevronDown aria-hidden="true" size={16} className="shrink-0 text-[#8A1538]" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#101914]/10 pt-4 text-xs text-[#101914]/65">
          <p>Explore a service to see its current career opportunities.</p>
          <div className="flex flex-wrap items-center gap-4">
            {!reduced && <button type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)} className="inline-flex items-center gap-2 hover:text-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8A1538]">{paused ? <Play size={14} /> : <Pause size={14} />}{paused ? "Resume motion" : "Pause motion"}</button>}
            <Link href="/find-job" className="inline-flex items-center gap-2 font-semibold text-[#8A1538]">All vacancies <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </div>
      {activeItem && position && createPortal(
        <div ref={panelRef} id={panelId} role="region" aria-label={`Openings for ${activeItem.name}`}
          style={position} className="fixed z-[10002] flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#101914]/15 bg-[#FAF8F4] text-[#101914] shadow-[0_16px_55px_rgba(16,25,20,0.20)]">
          <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#101914]/10 px-4 py-4">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8A1538]"><BriefcaseBusiness size={14} /> Current opportunities</p>
              <h3 className="mt-2 text-base font-semibold leading-snug">{activeItem.name}</h3>
              {jobsState.status === "ready" && <p className="mt-2 text-xs text-[#101914]/65"><strong className="font-semibold text-[#8A1538]">{openingCount(activeJobs)} {openingCount(activeJobs) === 1 ? "opening" : "openings"}</strong> across {activeJobs.length} {activeJobs.length === 1 ? "role" : "roles"}</p>}
            </div>
            <button type="button" data-close-openings aria-label="Close vacancies" onClick={() => closePanel(true)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#101914]/15 hover:text-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8A1538]"><X size={18} /></button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4" data-lenis-prevent>
            {jobsState.status === "loading" ? <p className="py-6 text-sm text-[#101914]/65" role="status">Loading current vacancies…</p> :
             jobsState.status === "error" ? <p className="py-6 text-sm text-[#101914]/65" role="status">Vacancies are temporarily unavailable. Please check the careers page.</p> :
             !activeJobs.length ? <p className="py-6 text-sm text-[#101914]/65">No current openings in this division. Check back for future opportunities.</p> :
             <ul className="divide-y divide-[#101914]/10">
               {activeJobs.map((job) => <li key={job.id}>
                 <Link href={`/find-job/${encodeURIComponent(job.slug)}`} prefetch={false} className="group flex min-w-0 items-start gap-3 py-3 hover:text-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8A1538]">
                   <span className="min-w-0 flex-1">
                     {(job.isUrgent || job.status === "urgent") && <span className="mb-1 inline-block rounded bg-[#8A1538]/10 px-2 py-0.5 text-[10px] font-semibold text-[#8A1538]">Urgent</span>}
                     <span className="block break-words text-sm font-medium leading-snug">{job.title}</span>
                     <span className="mt-1 block text-xs leading-5 text-[#101914]/60">{job.location} · {job.vacancies} {job.vacancies === 1 ? "opening" : "openings"}</span>
                   </span>
                   <ArrowUpRight size={15} className="mt-1 shrink-0 text-[#8A1538]" />
                 </Link>
               </li>)}
             </ul>}
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#101914]/10 px-4 py-3 text-xs font-semibold">
            <Link href={activeItem.href} className="inline-flex items-center gap-1.5 text-[#101914]/80 hover:text-[#8A1538]">View service <ArrowUpRight size={13} /></Link>
            <Link href="/find-job" className="inline-flex items-center gap-1.5 text-[#8A1538]">All jobs <ArrowUpRight size={13} /></Link>
          </div>
        </div>, document.body)}
    </section>
  );
}
