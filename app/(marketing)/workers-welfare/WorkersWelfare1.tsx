"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

import { EASE } from "@/lib/motion";
import {
  band, hero, proofTiles, compliance, lredc, clients, fifa, forum, standard,
  closing, gallery, welfareSections,
} from "@/lib/welfare-data";

const body = "text-sm leading-7 text-[#101914]/70 sm:text-base sm:leading-8";
const p = gallery.photos;
/* One photo per chapter, in the order of welfareSections. */
const CHAPTER_PHOTOS = [p[2], p[7], p[6], p[1], p[0], p[2]];

function Picture({ src, alt }: { src: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />;
}

function Heading({ children }: { children: string }) {
  const words = children.split(" ");
  const half = Math.ceil(words.length / 2);
  return (
    <h2 className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.045em]">
      {words.slice(0, half).join(" ")} <span className="text-[#101914]/50">{words.slice(half).join(" ")}</span>
    </h2>
  );
}

/* A chapter tells the side panel when it reaches the middle of the screen. */
function Chapter({ index, title, onActive, children }: { index: number; title: string; onActive: (i: number) => void; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -54% 0px" });
  const photo = CHAPTER_PHOTOS[index];
  useEffect(() => { if (inView) onActive(index); }, [inView, index, onActive]);

  return (
    <section ref={ref} id={welfareSections[index].id} className="scroll-mt-24 border-b border-[#101914]/15 py-16 lg:py-28">
      <div className="relative mb-8 aspect-[3/2] overflow-hidden lg:hidden"><Picture src={photo.src} alt={photo.caption} /></div>
      <Heading>{title}</Heading>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Lines({ items }: { items: string[] }) {
  return (
    <ul className="border-t border-[#101914]/15">
      {items.map((t) => (
        <li key={t} className="group flex gap-4 border-b border-[#101914]/15 py-4 text-base leading-7 sm:text-lg">
          <span aria-hidden className="mt-3.5 h-px w-4 shrink-0 bg-[#8A1538] transition-all duration-300 group-hover:w-9" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function Score() {
  const [i, setI] = useState(1);
  const bar = fifa.bars[i];
  return (
    <div className="my-10 bg-[#101914] p-6 text-white sm:p-10">
      <div className="flex gap-2" role="group" aria-label="Audit year">
        {fifa.bars.map((b, n) => (
          <button key={b.when} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-11 rounded-full px-5 text-sm font-medium ${n === i ? "bg-[#F5F2EC] text-[#101914]" : "border border-white/30"}`}>{b.when}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-8 text-[clamp(3.5rem,9vw,7rem)] font-medium leading-none tracking-[-0.06em]">{bar.label}</p>
      <div className="mt-6 h-1 bg-white/15">
        <motion.div className="h-full bg-[#E5A9BC]" initial={false} animate={{ width: `${bar.value}%` }} transition={{ duration: 0.9, ease: EASE }} />
      </div>
      <p className="mt-5 text-sm leading-7 text-white/70">{fifa.progressText}</p>
    </div>
  );
}

export default function WorkersWelfarePage() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const photo = CHAPTER_PHOTOS[active];
  const shown = open === null ? null : p[open];

  useEffect(() => {
    if (open === null) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <main className="overflow-clip bg-[#F5F2EC] text-[#101914]">
      {/* Hero runs under the transparent header */}
      <section className="relative isolate flex min-h-svh flex-col items-center justify-end overflow-hidden bg-[#101914] px-5 pb-16 pt-28 text-center text-white">
        <div className="absolute inset-0 -z-20"><Picture src={hero.image} alt="" /></div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#07100C]/75 via-[#07100C]/35 to-[#07100C]/90" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#E5A9BC]">{band.eyebrow}</p>
        <h1 className="mt-5 max-w-5xl text-[clamp(2.7rem,8vw,7rem)] font-medium leading-[0.98] tracking-[-0.055em]">{hero.title.replace("\n", " ")}</h1>
        <p className="mt-6 max-w-xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">{hero.subhead}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={hero.primary.href} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#8A1538] px-7 text-sm font-medium">{hero.primary.label}<ArrowUpRight size={16} aria-hidden /></Link>
          <Link href={hero.secondary.href} className="inline-flex min-h-12 items-center rounded-full border border-white/50 px-7 text-sm font-medium">{hero.secondary.label}</Link>
        </div>
      </section>

      <dl className="grid grid-cols-2 gap-px bg-white/20 lg:grid-cols-4">
        {proofTiles.map((t) => (
          <div key={t.value} className="flex flex-col-reverse justify-end bg-[#8A1538] p-5 text-center text-white sm:p-8">
            <dt className="mt-2 text-xs leading-5 text-white/75 sm:text-sm sm:leading-6">{t.label}</dt>
            <dd className="text-3xl font-medium tracking-[-0.05em] sm:text-5xl">{t.value}</dd>
          </div>
        ))}
      </dl>

      {/* Story: fixed index and photo on the left, chapters scroll on the right */}
      <div className="container-pigeon grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <aside className="sticky top-[88px] hidden h-[calc(100svh-88px)] flex-col justify-center gap-6 self-start py-6 lg:flex">
          <nav aria-label="On this page">
            {welfareSections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} aria-current={i === active ? "true" : undefined} className={`flex items-center gap-3 py-1.5 text-sm font-medium transition-colors ${i === active ? "text-[#8A1538]" : "text-[#101914]/45 hover:text-[#101914]"}`}>
                <span aria-hidden className={`h-[2px] bg-current transition-all duration-500 ${i === active ? "w-10" : "w-4"}`} />{s.nav}
              </a>
            ))}
          </nav>
          <figure className="min-h-0 flex-1">
            <div className="relative h-[calc(100%-3rem)] max-h-[30rem] overflow-hidden bg-[#EDE7DB]">
              <AnimatePresence initial={false}>
                <motion.div key={`${active}`} className="absolute inset-0" initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
                  <Picture src={photo.src} alt={photo.caption} />
                </motion.div>
              </AnimatePresence>
            </div>
            <figcaption className="mt-2 line-clamp-2 text-xs leading-5 text-[#101914]/55">{photo.when}: {photo.caption}</figcaption>
          </figure>
        </aside>

        <div>
          <Chapter index={0} title={compliance.title} onActive={setActive}>
            <p className={`mb-6 ${body}`}>{compliance.intro}</p>
            <Lines items={compliance.items} />
            <p className="mt-8 border-l-2 border-[#8A1538] pl-5 text-base leading-8">{compliance.insurance}</p>
          </Chapter>

          <Chapter index={1} title={lredc.title} onActive={setActive}>
            <div className={`space-y-4 ${body}`}>{lredc.paragraphs.map((t) => <p key={t}>{t}</p>)}</div>
            <Link href="/media" className="mt-6 inline-flex items-center gap-2 border-b border-[#101914] pb-1 text-sm font-medium">{lredc.link}<ArrowUpRight size={16} aria-hidden /></Link>
          </Chapter>

          <Chapter index={2} title={clients.title} onActive={setActive}>
            <p className={body}>{clients.body}</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {[clients.clients, clients.requirements, clients.projects].map((list, i) => (
                <div key={i} className="border-t-2 border-[#8A1538] pt-4">
                  <h3 className="mb-3 text-xs text-[#101914]/55">{["Clients", "Requirements", "Projects"][i]}</h3>
                  <ul className="space-y-1 font-medium">{list.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>
          </Chapter>

          <Chapter index={3} title={fifa.title} onActive={setActive}>
            <p className={body}>{fifa.body}</p>
            <p className="mt-6 text-xl font-medium leading-relaxed tracking-[-0.02em] text-[#8A1538]">{fifa.stadiums.join(" / ")}</p>
            <Score />
            <Lines items={fifa.points} />
            <p className="mt-8 bg-[#8A1538] p-6 text-lg leading-8 text-white sm:p-8">{fifa.recognition}</p>
            <details className="group mt-8 border-y border-[#101914]/15">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 text-lg font-medium">{fifa.milestonesTitle}<span aria-hidden className="text-2xl transition-transform group-open:rotate-45">+</span></summary>
              <ul className="grid gap-x-8 pb-6 sm:grid-cols-2">
                {fifa.milestones.map((m) => <li key={m} className="border-t border-[#101914]/10 py-3 text-sm leading-6">{m}</li>)}
              </ul>
            </details>
          </Chapter>

          <Chapter index={4} title={forum.title} onActive={setActive}>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label="How the forum works">
              {forum.tabs.map((t, i) => (
                <button key={t.key} type="button" aria-pressed={i === step} onClick={() => setStep(i)} className={`border-t-4 pt-3 text-left text-sm font-medium sm:text-base ${i <= step ? "border-[#8A1538]" : "border-[#101914]/15 text-[#101914]/55"}`}>{t.key}</button>
              ))}
            </div>
            <p aria-live="polite" className="min-h-40 py-8 text-xl font-medium leading-relaxed tracking-[-0.02em] sm:text-2xl">{forum.tabs[step].text}</p>
            <p className={body}>{forum.visit}</p>
            <p className="mt-4 text-sm font-medium text-[#8A1538]">{forum.visitors.join(" / ")} ({forum.visitYears.join(", ")})</p>
          </Chapter>

          <Chapter index={5} title={standard.title} onActive={setActive}>
            <p className="text-xl font-medium leading-relaxed tracking-[-0.02em] sm:text-3xl">{standard.paragraphs[0]}</p>
            <p className={`mt-6 ${body}`}>{standard.paragraphs[1]}</p>
          </Chapter>
        </div>
      </div>

      {/* Gallery: tap any photo to enlarge */}
      <section className="bg-[#101914] py-16 text-white sm:py-24">
        <div className="container-pigeon">
          <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] font-medium tracking-[-0.045em]">{gallery.title}</h2>
          <ul className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {p.map((ph, i) => (
              <li key={ph.src}>
                <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge: ${ph.caption}`} className="group relative block aspect-square w-full overflow-hidden">
                  <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Picture src={ph.src} alt="" /></span>
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 p-3 pt-10 text-left text-xs font-medium sm:text-sm">{ph.when}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {shown && (
        <div role="dialog" aria-modal="true" aria-label={shown.caption} onClick={() => setOpen(null)} className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-black/95 p-5 text-white">
          <button type="button" autoFocus aria-label="Close" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/40"><X size={20} aria-hidden /></button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shown.src} alt="" className="max-h-[75svh] max-w-full object-contain" />
          <p className="max-w-2xl text-center text-sm leading-6">{shown.when}: {shown.caption}</p>
        </div>
      )}

      <section className="container-pigeon divide-y divide-[#101914]/15 py-12 sm:py-20">
        {closing.map((c) => (
          <Link key={c.href} href={c.href} className="group flex items-center justify-between gap-6 py-8 transition-colors hover:text-[#8A1538]">
            <span><span className="block text-sm text-[#101914]/55">{c.label}</span><span className="mt-2 block text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-5xl">{c.text}</span></span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#8A1538] text-white transition-transform duration-500 group-hover:rotate-45 sm:h-16 sm:w-16"><ArrowUpRight aria-hidden /></span>
          </Link>
        ))}
      </section>
    </main>
  );
}