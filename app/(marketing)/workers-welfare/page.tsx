"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Minus,
  Plus,
} from "lucide-react";

import { EASE } from "@/lib/motion";
import {
  band,
  hero,
  proofTiles,
  compliance,
  lredc,
  clients,
  fifa,
  forum,
  standard,
  closing,
  gallery,
  welfareSections,
} from "@/lib/welfare-data";
import FifaDetail from "./FifaDetail";

const h2 =
  "text-[clamp(2rem,4.6vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em]";
const body = "text-sm leading-7 sm:text-base sm:leading-8";
const HEADER = 88; // height of your fixed site header, in px
const PEEK = 14; // strip of each earlier card left showing

/* ───────── Stacking card ─────────
   A card taller than the screen scrolls until its bottom is visible, then sticks,
   so nothing gets hidden on small phones or landscape screens. */
function StackCard({
  i,
  total,
  progress,
  className,
  children,
}: {
  i: number;
  total: number;
  progress: MotionValue<number>;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(HEADER + i * PEEK);
  const reduce = useReducedMotion();
  const scale = useTransform(
    progress,
    [i / total, 1],
    [1, 1 - (total - 1 - i) * 0.035],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setTop(
        Math.min(HEADER + i * PEEK, window.innerHeight - el.offsetHeight - 12),
      );
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [i]);

  return (
    <div ref={ref} className="sticky mb-6 sm:mb-10" style={{ top }}>
      <motion.article
        style={reduce ? undefined : { scale }}
        className={`origin-top overflow-hidden shadow-[0_-18px_50px_-30px_rgba(16,25,20,0.55)] lg:min-h-[min(40rem,calc(100svh-9rem))] ${className}`}
      >
        {children}
      </motion.article>
    </div>
  );
}

/* Text on one side, picture or detail on the other; stacked on phones. */
function Split({ text, side }: { text: ReactNode; side: ReactNode }) {
  return (
    <div className="grid lg:min-h-[inherit] lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
        {text}
      </div>
      <div className="relative min-h-56 sm:min-h-72">{side}</div>
    </div>
  );
}

function Picture({
  src,
  alt,
  eager = false,
}: {
  src: string;
  alt: string;
  eager?: boolean;
}) {
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em]">
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

function TwoTone({ text }: { text: string }) {
  const words = text.split(" ");
  const cutAt = Math.ceil(words.length / 2);
  return (
    <>
      {words.slice(0, cutAt).join(" ")}{" "}
      <span className="opacity-55">{words.slice(cutAt).join(" ")}</span>
    </>
  );
}

function Title({ label, children }: { label: string; children: string }) {
  return (
    <>
      <Eyebrow>{label}</Eyebrow>
      <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,3rem)] font-medium leading-[1.04] tracking-[-0.04em]">
        <TwoTone text={children} />
      </h2>
    </>
  );
}

/* Accordion with the same filling line as the homepage "Who we are" block. */
function Forum() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);
  const [auto, setAuto] = useState(true);
  const running = auto && inView && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(
      () => setOpen((o) => (o + 1) % forum.tabs.length),
      6000,
    );
    return () => clearTimeout(t);
  }, [running, open]);

  return (
    <div ref={ref} className="border-t border-[#101914]/15">
      {forum.tabs.map((t, i) => {
        const on = open === i;
        return (
          <div key={t.key} className="relative border-b border-[#101914]/15">
            <motion.span
              key={`${on}-${running}`}
              aria-hidden
              className="absolute -top-px left-0 h-[2px] w-full origin-left bg-[#8A1538]"
              initial={{ scaleX: on && !running ? 1 : 0 }}
              animate={{ scaleX: on ? 1 : 0 }}
              transition={{ duration: on && running ? 6 : 0.4, ease: "linear" }}
            />
            <button
              type="button"
              aria-expanded={on}
              onClick={() => {
                setAuto(false);
                setOpen(on ? -1 : i);
              }}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span
                className={`text-xl font-medium tracking-[-0.02em] md:text-2xl ${on ? "" : "text-[#101914]/60"}`}
              >
                {t.key}
              </span>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${on ? "border-[#8A1538] bg-[#8A1538] text-white" : "border-[#101914]/15"}`}
              >
                {on ? (
                  <Minus size={17} aria-hidden />
                ) : (
                  <Plus size={17} aria-hidden />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-lg pb-6 text-sm leading-7 text-[#101914]/65 sm:text-base">
                    {t.text}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const card = { total: 4, progress: scrollYProgress };
  const photo = gallery.photos;

  return (
  
<div ref={ref} className="container-pigeon space-y-8 py-20 sm:py-28">

  {/* COMPLIANCE */}
  <section
    id={compliance.id}
    className="scroll-mt-24 overflow-hidden bg-white"
  >
    <div className="p-6 sm:p-10 lg:p-14">

      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <div>
          <span className="mb-5 block text-xs uppercase tracking-[0.22em] text-[#8A1538]">
            Standards & responsibility
          </span>
          <Title label={compliance.nav}>{compliance.title}</Title>
        </div>

        <p className={`max-w-lg text-[#101914]/65 ${body}`}>
          {compliance.intro}
        </p>
      </div>

      <div className="mt-12 border-t border-[#101914]/15">
        {compliance.items.map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="group flex items-center gap-5 border-b border-[#101914]/15 py-5 transition-colors hover:bg-[#F5F3EE] sm:px-4"
          >
            <span className="w-7 text-xs tabular-nums text-[#8A1538]/60">
              {String(i + 1).padStart(2, "0")}
            </span>

            <span className="flex-1 text-base font-medium leading-7 text-[#101914] sm:text-lg">
              {item}
            </span>

            <Check
              size={19}
              className="shrink-0 text-[#8A1538] transition-transform group-hover:scale-110"
            />
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 bg-[#F5F3EE] p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
        <div className="flex size-12 items-center justify-center bg-[#8A1538] text-white">
          <Check size={23} />
        </div>
        <p className={`text-[#101914]/75 ${body}`}>
          {compliance.insurance}
        </p>
      </div>

    </div>
  </section>


  {/* LREDC */}
  <section
    id={lredc.id}
    className="scroll-mt-24 overflow-hidden bg-[#E4E0D4]"
  >
    <div className="grid lg:grid-cols-[0.9fr_1.1fr]">

      <div className="flex flex-col justify-between p-7 sm:p-12 lg:p-14">
        <div>
          <span className="mb-6 block text-xs uppercase tracking-[0.22em] text-[#8A1538]">
            Development & learning
          </span>

          <Title label={lredc.nav}>{lredc.title}</Title>

          <div className={`mt-8 space-y-5 text-[#101914]/70 ${body}`}>
            {lredc.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <Link
          href="/media"
          className="mt-12 inline-flex w-fit items-center gap-3 border-b border-[#101914]/40 pb-3 text-sm font-medium transition-colors hover:border-[#8A1538] hover:text-[#8A1538]"
        >
          {lredc.link}
          <ArrowUpRight size={18} />
        </Link>
      </div>

      <div className="relative min-h-[360px] overflow-hidden sm:min-h-[500px] lg:min-h-[650px]">
        <motion.div
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
          className="absolute inset-0"
        >
          <Picture src={photo[7].src} alt={photo[7].caption} />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/50 to-transparent" />

        <span className="absolute bottom-8 left-8 text-xs uppercase tracking-[0.2em] text-white/80">
          Learning · Research · Development
        </span>
      </div>

    </div>
  </section>


  {/* CLIENTS */}
  <section
    id={clients.id}
    className="scroll-mt-24 overflow-hidden bg-[#101914] text-white"
  >
    <div className="p-7 sm:p-12 lg:p-14">

      <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <div>
          <span className="mb-6 block text-xs uppercase tracking-[0.22em] text-[#D7A1B0]">
            Trusted partnerships
          </span>
          <Title label={clients.nav}>{clients.title}</Title>
        </div>

        <div>
          <p className={`text-white/65 ${body}`}>
            {clients.body}
          </p>
          <p className="mt-5 text-sm leading-7 text-white/45">
            {clients.clients.join(" · ")}
          </p>
        </div>
      </div>

      <div className="mt-14 grid overflow-hidden border border-white/15 lg:grid-cols-[1fr_1fr]">

        {/* Background image */}
        <div className="relative min-h-[350px] overflow-hidden sm:min-h-[450px]">
          <Picture src={photo[6].src} alt="Pigeon Engineering projects" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/80 via-[#101914]/10 to-transparent" />

          <div className="absolute bottom-8 left-8 right-8">
            <p className="text-2xl font-medium leading-tight sm:text-4xl">
              Building relationships.
              <span className="block text-white/65">
                Delivering excellence.
              </span>
            </p>
          </div>
        </div>

        {/* Requirements */}
        <div className="flex flex-col justify-center bg-white/[0.04] p-7 sm:p-10 lg:p-12">
          <span className="mb-8 text-xs uppercase tracking-[0.2em] text-[#D7A1B0]">
            Our approach
          </span>

          <div className="border-t border-white/20">
            {clients.requirements.map((r, i) => (
              <motion.div
                key={r}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center justify-between gap-4 border-b border-white/20 py-5"
              >
                <span className="text-xl font-medium sm:text-2xl">
                  {r}
                </span>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-[#D7A1B0]"
                />
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-7 text-white/55">
            {clients.projects.join(" · ")} projects
          </p>
        </div>

      </div>
    </div>
  </section>


  {/* FIFA */}
  <section
    id={fifa.id}
    className="scroll-mt-24 overflow-hidden bg-[#F5F3EE]"
  >
    <div className="p-7 sm:p-12 lg:p-14">

      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <div>
          <span className="mb-6 block text-xs uppercase tracking-[0.22em] text-[#8A1538]">
            International sporting excellence
          </span>
          <Title label={fifa.nav}>{fifa.title}</Title>
        </div>

        <div>
          <p className={`text-[#101914]/65 ${body}`}>
            {fifa.body}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {fifa.stadiums.map((s) => (
              <span
                key={s}
                className="border border-[#101914]/20 px-4 py-2 text-xs font-medium text-[#101914]/70"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Progress visualization */}
      <div className="mt-16 bg-[#101914] p-7 text-white sm:p-12 lg:p-14">

        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="mb-4 block text-xs uppercase tracking-[0.2em] text-[#D7A1B0]">
              Project progression
            </span>
            <h3 className="text-3xl font-medium tracking-tight sm:text-5xl">
              Progress in action.
            </h3>
          </div>

          <ArrowUpRight size={28} className="text-[#D7A1B0]" />
        </div>

        <div className="grid gap-10 sm:grid-cols-2">
          {fifa.bars.map((bar, i) => (
            <div key={bar.when}>
              <div className="mb-4 flex items-end justify-between gap-3">
                <span className="text-4xl font-medium tracking-tight sm:text-5xl">
                  {bar.label}
                </span>
                <span className="pb-1 text-xs uppercase tracking-wider text-white/55">
                  {bar.when}
                </span>
              </div>

              <div className="h-2 overflow-hidden bg-white/10">
                <motion.div
                  className={`h-full ${
                    i === 0 ? "bg-[#8A1538]" : "bg-[#D7A1B0]"
                  }`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${bar.value * 0.8}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.1,
                    delay: i * 0.2,
                    ease: EASE,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/15 pt-7">
          <p className={`max-w-3xl text-white/65 ${body}`}>
            {fifa.progressText}
          </p>
        </div>

      </div>
    </div>
  </section>

</div>

  );
}

/* Full-bleed photo that runs under the transparent header. */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-[#101914] text-white"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { y }}
        initial={reduce ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
      >
        <Picture src={hero.image} alt="" eager />
      </motion.div>
      {/* top shade keeps the transparent header readable */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#07100C]/75 via-[#07100C]/25 to-[#07100C]/95"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07100C]/70 to-transparent"
      />

      <motion.div
        style={reduce ? undefined : { opacity: fade }}
        className="container-pigeon pb-6 pt-28 sm:pb-10"
      >
        <div className="text-[#E5A9BC]">
          <Eyebrow>{band.eyebrow}</Eyebrow>
        </div>
        <h1 className="mt-5 whitespace-pre-line text-[clamp(2.6rem,7.5vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.05em]">
          {hero.title}
        </h1>
        <p className={`mt-6 max-w-xl text-white/85 ${body}`}>{hero.subhead}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href={hero.primary.href}
            className="group inline-flex items-center gap-4 text-sm font-medium"
          >
            {hero.primary.label}
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8A1538] transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight size={17} aria-hidden />
            </span>
          </Link>
          <Link
            href={hero.secondary.href}
            className="border-b border-white pb-1 text-sm font-medium hover:border-[#E5A9BC] hover:text-[#E5A9BC]"
          >
            {hero.secondary.label}
          </Link>
        </div>
        <dl className="mt-10 grid grid-cols-2 border-t border-white/25 lg:grid-cols-4">
          {proofTiles.map((t) => (
            <div
              key={t.value}
              className="flex flex-col-reverse justify-end pr-4 pt-5"
            >
              <dt className="mt-1 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
                {t.label}
              </dt>
              <dd className="text-3xl font-medium tracking-[-0.05em] sm:text-5xl">
                {t.value}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}

/* Words darken one by one as you scroll through the statement. */
function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = text.split(" ");
  return (
    <p
      ref={ref}
      className="mt-7 text-[clamp(1.6rem,3.8vw,3.2rem)] font-medium leading-[1.2] tracking-[-0.035em]"
    >
      {reduce
        ? text
        : words.map((w, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {w}
            </Word>
          ))}
    </p>
  );
}

/* Short tab names and headline figures, in the same order as fifa.points. */
const COMMITMENTS = [
  { tab: "Ethical audit", figure: "98%", photo: 1 },
  { tab: "Fee reimbursement", figure: "QAR 5M+", photo: 7 },
  { tab: "Air tickets", figure: "Annual", photo: 6 },
  { tab: "Recruitment", figure: "Direct", photo: 0 },
];

/**
 * Replaces the FifaDetail function in your Workers' Welfare page.
 * Add to your imports if missing:
 *   import { useRef, useState } from "react";
 *   import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
 *   import { Award, Check } from "lucide-react";
 * It still uses what you already have: COMMITMENTS, gallery, fifa, EASE, Picture, TwoTone.
 */

/** A check that fills in when it scrolls into view, so the list "ticks off" as you read. */
function Tick({ delay = 0 }: { delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, amount: 1 });
  const on = seen || reduce;
  return (
    <span
      ref={ref}
      aria-hidden
      style={{ transitionDelay: on ? `${delay}ms` : "0ms" }}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-700 group-hover:border-white group-hover:bg-white group-hover:text-[#8A1538] ${
        on ? "border-[#8A1538] bg-[#8A1538] text-white" : "border-[#8A1538]/30 text-[#8A1538]/40"
      }`}
    >
      <Check size={17} strokeWidth={2} />
    </span>
  );
}


export default function WorkersWelfarePage() {
  const reduce = useReducedMotion();
  const rail = useRef<HTMLUListElement>(null);
  const slide = (dir: number) =>
    rail.current?.scrollBy({
      left: dir * rail.current.clientWidth * 0.8,
      behavior: reduce ? "auto" : "smooth",
    });

  return (
    <main className="overflow-clip bg-[#F5F2EC] text-[#101914]">
      <Hero />

      <nav
        aria-label="On this page"
        className="container-pigeon flex gap-2 overflow-x-auto pt-10 [scrollbar-width:none] sm:flex-wrap"
      >
        {welfareSections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-[#101914]/20 px-5 text-sm font-medium hover:bg-[#8A1538] hover:text-white"
          >
            {s.nav}
          </a>
        ))}
      </nav>

      <Story />

      <FifaDetail commitments={COMMITMENTS} photos={gallery.photos} fifa={fifa}/>

      {/* Forum: a real yearly-to-monthly sequence, drawn as one line */}
      
<section
  id={forum.id}
  className="scroll-mt-24 bg-[#F5F3EE] py-16 sm:py-24"
>
  <div className="container-pigeon">

    {/* Heading */}
    <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <span className="mb-4 block text-xs uppercase tracking-[0.2em] text-[#8A1538]">
          {forum.nav}
        </span>
        <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.05em] sm:text-6xl">
          {forum.title}
        </h2>
      </div>

      <p className="max-w-sm text-sm leading-7 text-[#101914]/60">
        {forum.visit}
      </p>
    </div>

    {/* Image and forum */}
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-start">

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative aspect-[4/3] overflow-hidden"
      >
        <Picture
          src={gallery.photos[0].src}
          alt={gallery.photos[0].caption}
        />
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="lg:pt-2"
      >
        <Forum />
      </motion.div>
    </div>

  

  </div>
</section>


      <section
        id={standard.id}
        className="scroll-mt-24 bg-[#EDE7DB] py-20 sm:py-32"
      >
        <div className="container-pigeon grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-20">
          <div>
            <div className="text-[#8A1538]">
              <Eyebrow>{standard.title}</Eyebrow>
            </div>
            <Statement text={standard.paragraphs[0]} />
            <p className={`mt-10 max-w-2xl text-[#101914]/70 ${body}`}>
              {standard.paragraphs[1]}
            </p>
          </div>
          <div className="relative aspect-[4/5] max-h-[36rem] w-full overflow-hidden">
            <Picture
              src={gallery.photos[1].src}
              alt={gallery.photos[1].caption}
            />
          </div>
        </div>
      </section>

      {/* Gallery: swipe or use the arrows; clippings stay uncropped */}
      <section className="py-16 sm:py-24">
        <div className="container-pigeon">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={h2}>
              <TwoTone text={gallery.title} />
            </h2>
            <div className="flex gap-2">
              {[
                [-1, ArrowLeft, "Previous photos"],
                [1, ArrowRight, "Next photos"],
              ].map(([dir, Icon, label]) => {
                const I = Icon as typeof ArrowLeft;
                return (
                  <button
                    key={label as string}
                    type="button"
                    aria-label={label as string}
                    onClick={() => slide(dir as number)}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#101914]/25 hover:bg-[#101914] hover:text-white"
                  >
                    <I size={19} aria-hidden />
                  </button>
                );
              })}
            </div>
          </div>
          <ul
            ref={rail}
            className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none]"
          >
            {gallery.photos.map((p) => (
              <li
                key={p.src}
                className="w-[85%] shrink-0 snap-start sm:w-[55%] lg:w-[38%]"
              >
                <figure>
                  <a
                    href={p.src}
                    target="_blank"
                    rel="noreferrer"
                    className="relative block aspect-[3/2] overflow-hidden bg-[#101914]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.src}
                      alt={p.caption}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </a>
                  <figcaption className="mt-4 text-sm leading-6">
                    <strong className="block text-[#8A1538]">{p.when}</strong>
                    {p.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        {closing.map((c, i) => (
          <Link
            key={c.href}
            href={c.href}
            className={`group flex min-h-64 flex-col items-center justify-center gap-4 p-8 text-center text-white ${i ? "bg-[#101914]" : "bg-[#8A1538]"}`}
          >
            <span className="text-sm opacity-70">{c.label}</span>
            <span className="max-w-md text-2xl font-medium leading-tight sm:text-4xl">
              {c.text}
            </span>
            <ArrowUpRight
              aria-hidden
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </Link>
        ))}
      </section>
    </main>
  );
}
