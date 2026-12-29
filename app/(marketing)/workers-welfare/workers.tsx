"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Minus, Plus } from "lucide-react";

import { EASE } from "@/lib/motion";
import {
  band, hero, proofTiles, compliance, lredc, clients, fifa, forum, standard,
  closing, gallery, welfareSections,
} from "@/lib/welfare-data";

const h2 = "text-[clamp(2rem,4.6vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em]";
const body = "text-sm leading-7 sm:text-base sm:leading-8";
const HEADER = 88; // height of your fixed site header, in px
const PEEK = 14;   // strip of each earlier card left showing

/* ───────── Stacking card ─────────
   A card taller than the screen scrolls until its bottom is visible, then sticks,
   so nothing gets hidden on small phones or landscape screens. */
function StackCard({ i, total, progress, className, children }: {
  i: number; total: number; progress: MotionValue<number>; className: string; children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(HEADER + i * PEEK);
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * 0.035]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setTop(Math.min(HEADER + i * PEEK, window.innerHeight - el.offsetHeight - 12));
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => { observer.disconnect(); window.removeEventListener("resize", update); };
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
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">{text}</div>
      <div className="relative min-h-56 sm:min-h-72">{side}</div>
    </div>
  );
}

function Picture({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em]">
      <span aria-hidden className="h-px w-8 bg-current" />{children}
    </p>
  );
}

function TwoTone({ text }: { text: string }) {
  const words = text.split(" ");
  const cutAt = Math.ceil(words.length / 2);
  return <>{words.slice(0, cutAt).join(" ")} <span className="opacity-55">{words.slice(cutAt).join(" ")}</span></>;
}

function Title({ label, children }: { label: string; children: string }) {
  return (
    <>
      <Eyebrow>{label}</Eyebrow>
      <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,3rem)] font-medium leading-[1.04] tracking-[-0.04em]"><TwoTone text={children} /></h2>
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
    const t = setTimeout(() => setOpen((o) => (o + 1) % forum.tabs.length), 6000);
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
            <button type="button" aria-expanded={on} onClick={() => { setAuto(false); setOpen(on ? -1 : i); }} className="flex w-full items-center justify-between gap-4 py-5 text-left">
              <span className={`text-xl font-medium tracking-[-0.02em] md:text-2xl ${on ? "" : "text-[#101914]/60"}`}>{t.key}</span>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${on ? "border-[#8A1538] bg-[#8A1538] text-white" : "border-[#101914]/15"}`}>
                {on ? <Minus size={17} aria-hidden /> : <Plus size={17} aria-hidden />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.45, ease: EASE }} className="overflow-hidden">
                  <p className="max-w-lg pb-6 text-sm leading-7 text-[#101914]/65 sm:text-base">{t.text}</p>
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const card = { total: 4, progress: scrollYProgress };
  const photo = gallery.photos;

  return (
    <div ref={ref} className="container-pigeon py-16 sm:py-24">
      <div id={compliance.id} className="scroll-mt-24" />
      <StackCard i={0} {...card} className="bg-white">
        <div className="p-6 sm:p-10 lg:p-14">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
            <div><Title label={compliance.nav}>{compliance.title}</Title></div>
            <p className={`self-end text-[#101914]/70 ${body}`}>{compliance.intro}</p>
          </div>
          <ul className="mt-8 grid gap-px overflow-hidden bg-[#101914]/10 sm:grid-cols-2 lg:grid-cols-3">
            {compliance.items.map((item) => (
              <li key={item} className="flex gap-3 bg-[#F5F2EC] p-5 sm:flex-col sm:gap-6 sm:p-6">
                <Check aria-hidden size={22} className="shrink-0 text-[#8A1538]" />
                <span className="text-base font-medium leading-snug sm:text-xl">{item}</span>
              </li>
            ))}
          </ul>
          <p className={`mt-4 bg-[#8A1538] p-6 text-white ${body}`}>{compliance.insurance}</p>
        </div>
      </StackCard>

      <div id={lredc.id} className="scroll-mt-24" />
      <StackCard i={1} {...card} className="bg-[#E4E0D4]">
        <Split
          text={<>
            <Title label={lredc.nav}>{lredc.title}</Title>
            <div className={`mt-6 space-y-4 text-[#101914]/75 ${body}`}>
              {lredc.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <Link href="/media" className="mt-6 inline-flex items-center gap-2 self-start border-b border-[#101914] pb-1 text-sm font-medium hover:border-[#8A1538] hover:text-[#8A1538]">
              {lredc.link}<ArrowUpRight size={17} aria-hidden />
            </Link>
          </>}
          side={<Picture src={photo[7].src} alt={photo[7].caption} />}
        />
      </StackCard>

      <div id={clients.id} className="scroll-mt-24" />
      <StackCard i={2} {...card} className="bg-[#8A1538] text-white">
        <Split
          text={<>
            <Title label={clients.nav}>{clients.title}</Title>
            <p className={`mt-6 text-white/80 ${body}`}>{clients.body}</p>
            <p className="mt-6 text-sm text-white/70">{clients.clients.join(", ")}</p>
          </>}
          side={
            <div className="relative isolate flex h-full flex-col justify-center p-6 sm:p-10">
              <div className="absolute inset-0 -z-20"><Picture src={photo[6].src} alt="" /></div>
              <div aria-hidden className="absolute inset-0 -z-10 bg-[#101914]/80" />
              <ul>
                {clients.requirements.map((r) => (
                  <li key={r} className="border-b border-white/20 py-3 text-2xl font-medium sm:text-3xl">{r}</li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-white/70">{clients.projects.join(", ")} projects</p>
            </div>
          }
        />
      </StackCard>

      <div id={fifa.id} className="scroll-mt-24" />
      <StackCard i={3} {...card} className="bg-[#101914] text-white">
        <Split
          text={<>
            <Title label={fifa.nav}>{fifa.title}</Title>
            <p className={`mt-5 text-white/75 ${body}`}>{fifa.body}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {fifa.stadiums.map((s) => <li key={s} className="rounded-full border border-white/25 px-3 py-1.5 text-xs sm:text-sm">{s}</li>)}
            </ul>
          </>}
          side={
            <figure className="flex h-full flex-col justify-end gap-6 bg-white/[0.06] p-6 sm:p-10">
              <div className="flex h-56 items-end gap-4 sm:h-72">
                {fifa.bars.map((bar, i) => (
                  <div key={bar.when} className="flex h-full flex-1 flex-col justify-end">
                    <span className="mb-2 text-3xl font-medium sm:text-4xl">{bar.label}</span>
                    <motion.div
                      className={`${i ? "bg-[#E5A9BC]" : "bg-[#8A1538]"}`}
                      style={{ height: `${bar.value * 0.8}%`, transformOrigin: "bottom" }}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.25, ease: EASE }}
                    />
                    <span className="mt-2 text-sm text-white/65">{bar.when}</span>
                  </div>
                ))}
              </div>
              <figcaption className="text-sm leading-7 text-white/75">{fifa.progressText}</figcaption>
            </figure>
          }
        />
      </StackCard>
    </div>
  );
}

/* Full-bleed photo that runs under the transparent header. */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-[#101914] text-white">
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
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#07100C]/75 via-[#07100C]/25 to-[#07100C]/95" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07100C]/70 to-transparent" />

      <motion.div style={reduce ? undefined : { opacity: fade }} className="container-pigeon pb-6 pt-28 sm:pb-10">
        <div className="text-[#E5A9BC]"><Eyebrow>{band.eyebrow}</Eyebrow></div>
        <h1 className="mt-5 whitespace-pre-line text-[clamp(2.6rem,7.5vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.05em]">{hero.title}</h1>
        <p className={`mt-6 max-w-xl text-white/85 ${body}`}>{hero.subhead}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href={hero.primary.href} className="group inline-flex items-center gap-4 text-sm font-medium">
            {hero.primary.label}
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8A1538] transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight size={17} aria-hidden /></span>
          </Link>
          <Link href={hero.secondary.href} className="border-b border-white pb-1 text-sm font-medium hover:border-[#E5A9BC] hover:text-[#E5A9BC]">{hero.secondary.label}</Link>
        </div>
        <dl className="mt-10 grid grid-cols-2 border-t border-white/25 lg:grid-cols-4">
          {proofTiles.map((t) => (
            <div key={t.value} className="flex flex-col-reverse justify-end pr-4 pt-5">
              <dt className="mt-1 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">{t.label}</dt>
              <dd className="text-3xl font-medium tracking-[-0.05em] sm:text-5xl">{t.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}

/* Words darken one by one as you scroll through the statement. */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="mt-7 text-[clamp(1.6rem,3.8vw,3.2rem)] font-medium leading-[1.2] tracking-[-0.035em]">
      {reduce ? text : words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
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

function FifaDetail() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const item = COMMITMENTS[active];
  const photo = gallery.photos[item.photo];
  const feature = gallery.photos[2];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-pigeon">
        <div role="group" aria-label="FIFA project commitments" className="grid grid-cols-2 border-b border-[#101914]/15 lg:grid-cols-4">
          {COMMITMENTS.map((c, i) => (
            <button key={c.tab} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`relative min-h-14 pr-3 text-left text-sm font-medium transition-colors sm:text-lg ${i === active ? "text-[#101914]" : "text-[#101914]/45 hover:text-[#8A1538]"}`}>
              {c.tab}
              {i === active && <motion.span layoutId="commitment-line" aria-hidden className="absolute -bottom-px left-0 h-[3px] w-full bg-[#8A1538]" />}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-20">
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden bg-[#EDE7DB]">
              <AnimatePresence initial={false}>
                <motion.div key={photo.src} className="absolute inset-0" initial={reduce ? false : { opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}>
                  <Picture src={photo.src} alt={photo.caption} />
                </motion.div>
              </AnimatePresence>
            </div>
            <figcaption className="mt-3 text-xs leading-5 text-[#101914]/55">{photo.when}: {photo.caption}</figcaption>
          </figure>
          <motion.div key={active} aria-live="polite" className="min-h-60" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-[clamp(3rem,7vw,6rem)] font-medium leading-none tracking-[-0.06em] text-[#8A1538]">{item.figure}</p>
            <p className="mt-6 max-w-lg text-base leading-8 text-[#101914]/75 sm:text-lg">{fifa.points[active]}</p>
          </motion.div>
        </div>

        <div className="relative isolate mt-20 flex min-h-[26rem] items-end overflow-hidden text-white">
          <div className="absolute inset-0 -z-20"><Picture src={feature.src} alt={feature.caption} /></div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07100C]/95 via-[#07100C]/60 to-transparent" />
          <p className="max-w-3xl p-6 text-lg font-medium leading-relaxed sm:p-12 sm:text-2xl">{fifa.recognition}</p>
        </div>

        <h3 className="mt-20 text-2xl font-medium tracking-[-0.03em] sm:text-4xl"><TwoTone text={fifa.milestonesTitle} /></h3>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {fifa.milestones.map((m) => (
            <li key={m} className="group flex gap-4 bg-[#F5F2EC] p-5 transition-colors duration-300 hover:bg-[#8A1538] hover:text-white sm:min-h-40 sm:flex-col sm:justify-between sm:p-6">
              <Check size={20} aria-hidden className="shrink-0 text-[#8A1538] group-hover:text-white" />
              <span className="text-sm font-medium leading-6 sm:text-base">{m}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function WorkersWelfarePage() {
  const reduce = useReducedMotion();
  const rail = useRef<HTMLUListElement>(null);
  const slide = (dir: number) =>
    rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });

  return (
    <main className="overflow-clip bg-[#F5F2EC] text-[#101914]">
      <Hero />

      <nav aria-label="On this page" className="container-pigeon flex gap-2 overflow-x-auto pt-10 [scrollbar-width:none] sm:flex-wrap">
        {welfareSections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-[#101914]/20 px-5 text-sm font-medium hover:bg-[#8A1538] hover:text-white">{s.nav}</a>
        ))}
      </nav>

      <Story />

      <FifaDetail />

      {/* Forum: a real yearly-to-monthly sequence, drawn as one line */}
      <section id={forum.id} className="scroll-mt-24 py-16 sm:py-24">
        <div className="container-pigeon">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <Title label={forum.nav}>{forum.title}</Title>
              <div className="relative mt-8 aspect-[3/2] overflow-hidden">
                <Picture src={gallery.photos[0].src} alt={gallery.photos[0].caption} />
              </div>
            </div>
            <Forum />
          </div>
          <div className="mt-14 grid gap-6 bg-[#E4E0D4] p-7 sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-16">
            <p className={body}>{forum.visit}</p>
            <ul className="text-2xl font-medium text-[#8A1538]">
              {forum.visitors.map((v) => <li key={v}>{v}</li>)}
              <li className="mt-3 text-sm text-[#101914]/60">{forum.visitYears.join(" and ")}</li>
            </ul>
          </div>
        </div>
      </section>

      <section id={standard.id} className="scroll-mt-24 bg-[#EDE7DB] py-20 sm:py-32">
        <div className="container-pigeon grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-20">
          <div>
          <div className="text-[#8A1538]"><Eyebrow>{standard.title}</Eyebrow></div>
          <Statement text={standard.paragraphs[0]} />
          <p className={`mt-10 max-w-2xl text-[#101914]/70 ${body}`}>{standard.paragraphs[1]}</p>
          </div>
          <div className="relative aspect-[4/5] max-h-[36rem] w-full overflow-hidden">
            <Picture src={gallery.photos[1].src} alt={gallery.photos[1].caption} />
          </div>
        </div>
      </section>

      {/* Gallery: swipe or use the arrows; clippings stay uncropped */}
      <section className="py-16 sm:py-24">
        <div className="container-pigeon">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={h2}><TwoTone text={gallery.title} /></h2>
            <div className="flex gap-2">
              {[[-1, ArrowLeft, "Previous photos"], [1, ArrowRight, "Next photos"]].map(([dir, Icon, label]) => {
                const I = Icon as typeof ArrowLeft;
                return (
                  <button key={label as string} type="button" aria-label={label as string} onClick={() => slide(dir as number)} className="flex h-12 w-12 items-center justify-center rounded-full border border-[#101914]/25 hover:bg-[#101914] hover:text-white">
                    <I size={19} aria-hidden />
                  </button>
                );
              })}
            </div>
          </div>
          <ul ref={rail} className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none]">
            {gallery.photos.map((p) => (
              <li key={p.src} className="w-[85%] shrink-0 snap-start sm:w-[55%] lg:w-[38%]">
                <figure>
                  <a href={p.src} target="_blank" rel="noreferrer" className="relative block aspect-[3/2] overflow-hidden bg-[#101914]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.src} alt={p.caption} loading="lazy" className="h-full w-full object-contain" />
                  </a>
                  <figcaption className="mt-4 text-sm leading-6"><strong className="block text-[#8A1538]">{p.when}</strong>{p.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-pigeon grid gap-4 pb-16 sm:pb-24 md:grid-cols-2">
        {closing.map((c, i) => (
          <Link key={c.href} href={c.href} className="group relative isolate flex min-h-72 flex-col justify-between gap-8 overflow-hidden bg-[#101914] p-7 text-white sm:p-10">
            <span className="absolute inset-0 -z-20 transition-transform duration-[1200ms] group-hover:scale-105">
              <Picture src={gallery.photos[i ? 6 : 1].src} alt="" />
            </span>
            <span aria-hidden className={`absolute inset-0 -z-10 ${i ? "bg-[#101914]/80" : "bg-[#8A1538]/85"}`} />
            <span className="text-sm text-white/75">{c.label}</span>
            <span className="flex items-end justify-between gap-6 text-2xl font-medium leading-tight tracking-[-0.03em] sm:text-4xl">
              {c.text}<ArrowRight aria-hidden className="shrink-0 transition-transform group-hover:translate-x-2" />
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}