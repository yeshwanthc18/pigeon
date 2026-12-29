"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  motionValue,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/* The first four are your real projects. The rest are DUMMY entries (names,
   clients and photos) — replace them with real ones. */
const projects = [
  { title: "Al Bayt Stadium", subtitle: "FIFA 2022 Opening Venue", client: "Project delivery partner", division: "Construction", location: "Al Khor, Qatar", image: "/images/al-bayt.jpg", outcome: "Supporting the delivery of a landmark stadium project for one of football's biggest global events." },
  { title: "CP-5B & CP-3", subtitle: "Lusail City", client: "Samsung C&T", division: "Construction", location: "Lusail, Qatar", image: "/images/lusail.jpg", outcome: "Contributing to major infrastructure and development works within Lusail City." },
  { title: "Doha Metro", subtitle: "Major Stations", client: "Project delivery partner", division: "Manpower & Technical Support", location: "Doha, Qatar", image: "/images/metro.jpg", outcome: "Supporting major transport infrastructure through project workforce and technical services." },
  { title: "QIRP Goldline", subtitle: "Underground Rail Project", client: "ALYSJ JV", division: "Construction", location: "Doha, Qatar", image: "/images/02.png", outcome: "Contributing to the delivery of a major underground rail infrastructure project." },
  // — DUMMY —
  { title: "Harbour District", subtitle: "Mixed-use Waterfront", client: "Client name", division: "Civil & MEP", location: "Doha, Qatar", image: "/images/construction.png", outcome: "Dummy text: civil and MEP works across a large waterfront development." },
  { title: "North Logistics Hub", subtitle: "Warehousing & Freight", client: "Client name", division: "Construction", location: "Ras Laffan, Qatar", image: "/images/Delivery.png", outcome: "Dummy text: groundworks and structures for a new regional logistics hub." },
  { title: "Central Facilities", subtitle: "Integrated Services", client: "Client name", division: "Facility Management", location: "West Bay, Doha", image: "/images/Resource.png", outcome: "Dummy text: long-term facility management for a landmark commercial tower." },
  { title: "Airport Security Upgrade", subtitle: "Terminal Services", client: "Client name", division: "Security Services", location: "Hamad, Doha", image: "/images/Support.png", outcome: "Dummy text: trained security personnel supporting a major terminal upgrade." },
];

type Project = (typeof projects)[number];

const N = projects.length;
const EASE = [0.22, 1, 0.36, 1] as const;
const OPEN_GROW = 4.4;
const GAP = 12;

/* One time-based spring drives every movement, so cards stay in perfect step
   and settle without a bounce. Raise `duration` for a slower, softer feel.
   Only cheap properties animate (width share, depth, turn, lift, scale): no height
   or radius changes, so there is no per-frame repaint. */
const SPRING = { type: "spring", duration: 1.05, bounce: 0 } as const;

/** Width share. One motion value per card drives BOTH the card and its hover zone. */
function grow(i: number, active: number | null) {
  return active === null ? 1 : i === active ? OPEN_GROW : 1;
}

/** The cheap, GPU-only part of each card's pose. active === null = nothing hovered. */
function pose(i: number, active: number | null) {
  const p = (i - (N - 1) / 2) / ((N - 1) / 2); // -1 (left edge) … 1 (right edge)

  // Nothing hovered: a gentle concave arc facing the viewer.
  if (active === null) return { y: 0, z: p * p * 60, rotateY: -p * 14, scale: 1 };
  // Hovered: steps forward and squares up.
  if (i === active) return { y: -6, z: 90, rotateY: 0, scale: 1.02 };
  // Everyone else: cover-flow, turned toward the open card and pushed back.
  const d = i - active;
  const dist = Math.min(Math.abs(d), 4);
  return { y: 0, z: -20 - dist * 12, rotateY: -Math.sign(d) * (15 + dist * 2), scale: 0.95 };
}

/* ───────── The opened project ───────── */

function Details({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col justify-between p-6 sm:p-8">
      <div>
        <div className="flex flex-wrap gap-2">
          {[project.division, project.location].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/25 bg-black/30 px-3.5 py-1.5 text-xs font-medium text-white"
            >
              {chip}
            </span>
          ))}
        </div>
        <h3 className="mt-5 font-display text-[clamp(1.9rem,2.8vw,3.2rem)] font-medium leading-[1.02] tracking-[-0.05em] text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-white/80 sm:text-base">{project.subtitle}</p>
      </div>

      <div className="flex items-end gap-3">
        <div className="flex-1 rounded-[20px] border border-white/40 bg-white/90 p-5 text-[#101914]">
          <p className="text-xs font-semibold text-[#8A1538]">Client / Partner</p>
          <p className="mt-1.5 text-base font-medium">{project.client}</p>
          <div className="my-3 h-px bg-[#101914]/12" />
          <p className="text-xs font-semibold text-[#8A1538]">Project contribution</p>
          <p className="mt-1.5 text-xs leading-5 text-[#101914]/75 sm:text-sm sm:leading-6">{project.outcome}</p>
        </div>
        <Link
          href="/projects"
          aria-label={`Explore ${project.title} and other projects`}
          className="pointer-events-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#101914] transition-colors hover:bg-[#8A1538] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-14 sm:w-14"
        >
          <ArrowUpRight size={22} strokeWidth={1.6} />
        </Link>
      </div>
    </div>
  );
}

/* ───────── Section ───────── */

export default function FeaturedProjects() {
  const reduce = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const zonesRef = useRef<HTMLDivElement>(null);
  const shown = useInView(zonesRef, { once: true, amount: 0.25 });

  const [active, setActive] = useState<number | null>(null);
  const [bg, setBg] = useState(0); // last project hovered → backdrop
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const intentTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  /* Fit the whole section inside the screen: row height = what is left
     after the heading and padding. */
  const [vh, setVh] = useState(800);
  const [headH, setHeadH] = useState(300);
  const [rowW, setRowW] = useState(1200);
  useEffect(() => {
    const onResize = () => setVh(window.innerHeight);
    onResize();
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(() => {
      if (headRef.current) setHeadH(headRef.current.offsetHeight);
      if (zonesRef.current) setRowW(zonesRef.current.offsetWidth);
    });
    if (headRef.current) ro.observe(headRef.current);
    if (zonesRef.current) ro.observe(zonesRef.current);
    return () => {
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      clearTimeout(leaveTimer.current);
      clearTimeout(intentTimer.current);
    };
  }, []);

  const rowH = Math.round(Math.min(600, Math.max(340, vh - headH - 150)));
  const openW = Math.max(380, ((rowW - GAP * (N - 1)) * OPEN_GROW) / (OPEN_GROW + N - 1));
  const imgW = Math.round(Math.max(560, openW + 60));
  const cardH = Math.round(rowH * 0.84);
  const imgH = cardH + 50;

  /* Hover is read from flat, invisible zones that follow the cards' widths —
     never from the 3D-rotated cards themselves — so it is always exact. */
  const hoverZone = (i: number) => {
    clearTimeout(leaveTimer.current);
    clearTimeout(intentTimer.current);
    intentTimer.current = setTimeout(() => {
      setActive(i);
      setBg(i);
    }, 70);
  };
  const leaveZone = () => clearTimeout(intentTimer.current);
  const closeSoon = () => {
    clearTimeout(intentTimer.current);
    clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setActive(null), 160);
  };
  const focusCard = (i: number) => {
    clearTimeout(leaveTimer.current);
    setActive(i);
    setBg(i);
  };

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  const spring = reduce ? { duration: 0 } : SPRING;

  /* One motion value per card; the card and its hover zone both read it, so
     they are always the same width and the spring only runs once. */
  const grows = useMemo(() => projects.map(() => motionValue(1)), []);
  useEffect(() => {
    const tr = reduce ? { duration: 0 } : SPRING;
    const controls = grows.map((mv, i) => animate(mv, grow(i, active), tr));
    return () => controls.forEach((c) => c.stop());
  }, [active, grows, reduce]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="featured-projects-title"
      className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-[#07100C] py-12 text-white lg:py-14"
    >
      {/* Backdrop: the project you last pointed at. Opacity-only crossfade, so it runs on the GPU. */}
      <motion.div aria-hidden className="absolute -inset-y-[6%] -inset-x-[2%] -z-20" style={reduce ? undefined : { y: bgY }}>
        <div className="absolute inset-0">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              className="absolute inset-0"
              style={{ willChange: "opacity" }}
              initial={false}
              animate={{ opacity: i === bg ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 1.6, ease: EASE }}
            >
              <Image src={p.image} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
            </motion.div>
          ))}
        </div>
      </motion.div>
      {/* Overlays: even tint → a pool of shade behind the heading → vignette */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#07100C]/55" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_42%_at_50%_16%,rgba(7,16,12,0.92),rgba(7,16,12,0)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#07100C]/60 via-transparent to-[#07100C]/80" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_50%,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_30%_at_50%_0%,rgba(138,21,56,0.22),transparent_70%)]" />

      <div className="container-pigeon px-5">
        {/* ───────── Heading (compact so the section fits laptops) ───────── */}
        <motion.div
          ref={headRef}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <span aria-hidden className="mb-4 h-[3px] w-14 bg-[#D89BAE] lg:mb-5" />
          <h2 id="featured-projects-title" className="font-display text-4xl font-medium leading-[1.03] tracking-[-0.05em] [text-shadow:0_2px_40px_rgba(0,0,0,0.55)] md:text-5xl xl:text-6xl">
            Projects that <span className="text-[#E5A9BC]">make an impact.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/90 [text-shadow:0_1px_24px_rgba(0,0,0,0.6)] md:text-base [@media(max-height:780px)]:hidden">
            A selection of landmark construction and infrastructure work across Qatar.
          </p>
          <Link
            href="/projects"
            className="group mt-6 inline-flex h-12 items-center gap-3 rounded-lg bg-[#8A1538] px-7 text-sm font-medium text-white transition-colors hover:bg-[#A52A4D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore all projects
            <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {/* ───────── Desktop: 3D row, opens on hover only ───────── */}
        <div className="relative left-1/2 mt-8 hidden w-[min(94vw,1360px)] -translate-x-1/2 lg:block" style={{ height: rowH }}>
          {/* counter */}
          <div className="absolute -top-9 right-0 z-10 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-sm backdrop-blur-md" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={active ?? "idle"}
                className="block"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {active === null ? (
                  <span className="text-white/70">{N} projects</span>
                ) : (
                  <>
                    <span className="tabular-nums">{String(active + 1).padStart(2, "0")}</span>
                    <span className="text-white/45"> / {String(N).padStart(2, "0")}</span>
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* floor shadow */}
          <div aria-hidden className="pointer-events-none absolute inset-x-[8%] bottom-0 h-12 rounded-[50%] bg-black/55 blur-3xl" />

          {/* Layer 1 — flat hit zones. Same widths as the cards, no 3D. */}
          <div
            ref={zonesRef}
            onMouseLeave={closeSoon}
            onMouseEnter={() => clearTimeout(leaveTimer.current)}
            className="absolute inset-0 flex cursor-pointer"
            style={{ gap: GAP }}
          >
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                onMouseEnter={() => hoverZone(i)}
                onMouseLeave={leaveZone}
                style={{ flexGrow: grows[i], flexBasis: 0, minWidth: 0 }}
              />
            ))}
          </div>

          {/* Layer 2 — the 3D cards. Click-through, except the open card's link. */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ perspective: 1500, perspectiveOrigin: "50% 35%" }}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setActive(null);
            }}
          >
            <motion.div
              style={{ gap: GAP, transformStyle: "preserve-3d" }}
              className="flex h-full items-center"
            >
              {projects.map((project, i) => {
                const isOpen = i === active;
                const resting = pose(i, null);
                const now = pose(i, active);
                return (
                  <motion.article
                    key={project.title}
                    tabIndex={0}
                    aria-label={`${project.title}, ${project.subtitle}`}
                    onFocus={() => focusCard(i)}
                    initial={{ ...resting, rotateY: resting.rotateY * 2.4, y: 80, opacity: 0 }}
                    animate={{ ...now, y: shown ? now.y : 80, opacity: shown ? 1 : 0 }}
                    transition={{
                      default: spring,
                      opacity: { duration: reduce ? 0 : 0.8, delay: shown && !reduce ? i * 0.07 : 0 },
                    }}
                    style={{ flexGrow: grows[i], flexBasis: 0, minWidth: 0, height: cardH, willChange: "transform" }}
                    className="relative isolate overflow-hidden rounded-[22px] bg-[#17201B] outline-none ring-1 ring-inset ring-white/15 focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {/* Photo at one fixed size, centred and clipped by the card.
                        Opening just reveals more of it — nothing is re-scaled per frame. */}
                    <div className="absolute inset-0 -z-20 flex items-center justify-center">
                      <motion.div
                        className="relative shrink-0"
                        style={{ width: imgW, height: imgH }}
                        initial={false}
                        animate={{ scale: isOpen ? 1 : 1.12 }}
                        transition={spring}
                      >
                        <Image src={project.image} alt="" fill sizes={`${imgW}px`} className="object-cover" />
                      </motion.div>
                    </div>
                    <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#050809]/25 via-transparent to-[#050809]/85" />
                    <motion.div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#050809]/55 to-transparent"
                      initial={false}
                      animate={{ opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: reduce ? 0 : 0.6 }}
                    />

                    {/* closed: just the name */}
                    <AnimatePresence initial={false}>
                      {!isOpen && (
                        <motion.div
                          key="label"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, transition: { duration: 0.18 } }}
                          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
                          className="absolute inset-x-0 bottom-5 px-3 text-center"
                        >
                          <p className="text-xs font-semibold leading-tight text-white">{project.title}</p>
                          <p className="mt-1 text-[10px] leading-tight text-white/65">{project.location}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* open: full project. Fixed final width, so text never re-wraps while the card grows. */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="details"
                          className="absolute inset-0"
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, transition: { duration: 0.12 } }}
                          transition={{ duration: 0.6, delay: reduce ? 0 : 0.28, ease: EASE }}
                        >
                          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2" style={{ width: openW }}>
                            <Details project={project} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* ───────── Mobile / tablet: swipeable open cards ───────── */}
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {projects.map((project) => (
            <article
              key={project.title}
              className="relative isolate h-[540px] w-[84vw] max-w-[520px] shrink-0 snap-center overflow-hidden rounded-[26px] bg-[#17201B] sm:h-[580px]"
            >
              <Image src={project.image} alt={`${project.title} — ${project.subtitle}`} fill sizes="84vw" className="-z-20 object-cover" />
              <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#050809]/65 via-[#050809]/10 to-[#050809]/80" />
              <Details project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}