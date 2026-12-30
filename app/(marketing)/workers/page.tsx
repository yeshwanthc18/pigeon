"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

import {
  band, hero, proofTiles, compliance, lredc, clients, fifa, forum, standard, closing, gallery,
} from "@/lib/welfare-data";

const p = gallery.photos;
const h2 = "text-[clamp(1.9rem,3.8vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.045em]";
const body = "text-sm leading-7 opacity-75 sm:text-base";

function Picture({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={`absolute inset-0 h-full w-full object-cover ${className}`} />;
}

/* One stop on the timeline: full width on phones, a wide slide on desktop. */
function Stop({ marker, title, pinned, children }: { marker: string; title: string; pinned: boolean; children: ReactNode }) {
  return (
    <article className={`flex flex-col border-t border-white/25 pt-6 ${pinned ? "w-[min(72vw,62rem)] shrink-0" : "w-full"}`}>
      <p className="relative text-sm font-medium text-[#E5A9BC]">
        <span aria-hidden className="absolute -top-[31px] left-0 h-3.5 w-3.5 rounded-full bg-[#E5A9BC]" />{marker}
      </p>
      <h3 className="mt-3 max-w-3xl text-[clamp(1.6rem,2.8vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.04em]">{title}</h3>
      <div className="mt-6">{children}</div>
    </article>
  );
}

/* Vertical scroll drives the timeline sideways. It only pins when every slide fits the screen. */
function Journey() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const wide = window.innerWidth >= 1024 && !reduce;
      const fits = el.offsetHeight <= window.innerHeight - 120;
      setPinned(wide && fits);
      setDistance(Math.max(0, el.scrollWidth - el.clientWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, [reduce, pinned]);

  return (
    <section ref={section} className="relative bg-[#101914] text-white" style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-[88px]" : "py-16 sm:py-24"}>
        <motion.div ref={track} style={{ x: pinned ? x : 0 }} className={`flex px-5 sm:px-10 lg:px-16 ${pinned ? "flex-row items-start gap-16" : "flex-col gap-16"}`}>
          <Stop pinned={pinned} marker={lredc.nav} title={lredc.title}>
            <div className="grid gap-8 md:grid-cols-2">
              <div className={`space-y-4 ${body}`}>
                {lredc.paragraphs.map((t) => <p key={t}>{t}</p>)}
                <Link href="/media" className="inline-flex items-center gap-2 border-b border-current pb-1 font-medium">{lredc.link}<ArrowUpRight size={16} aria-hidden /></Link>
              </div>
              <div className="relative min-h-60"><Picture src={p[7].src} alt={p[7].caption} /></div>
            </div>
          </Stop>

          <Stop pinned={pinned} marker={fifa.nav} title={fifa.title}>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className={body}>{fifa.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{fifa.stadiums.map((s) => <li key={s} className="rounded-full border border-white/30 px-3 py-1.5 text-xs">{s}</li>)}</ul>
              </div>
              <figure className="bg-white/[0.07] p-6">
                <div className="flex h-48 items-end gap-4">
                  {fifa.bars.map((b, i) => (
                    <div key={b.when} className="flex h-full flex-1 flex-col justify-end">
                      <span className="text-3xl font-medium">{b.label}</span>
                      <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} style={{ height: `${b.value * 0.7}%`, transformOrigin: "bottom" }} className={`mt-2 ${i ? "bg-[#E5A9BC]" : "bg-[#8A1538]"}`} />
                      <span className="mt-2 text-xs opacity-70">{b.when}</span>
                    </div>
                  ))}
                </div>
                <figcaption className={`mt-4 ${body}`}>{fifa.progressText}</figcaption>
              </figure>
            </div>
          </Stop>

          <Stop pinned={pinned} marker={fifa.nav} title={fifa.milestonesTitle}>
            <ul className="grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {fifa.milestones.map((m) => <li key={m} className="bg-[#101914] p-4 text-sm leading-6 transition-colors hover:bg-[#8A1538] lg:min-h-36">{m}</li>)}
            </ul>
            <ul className="mt-6 grid gap-x-8 md:grid-cols-2">
              {fifa.points.map((t) => <li key={t} className="border-t border-white/15 py-3 text-sm leading-6 opacity-80">{t}</li>)}
            </ul>
          </Stop>

          <Stop pinned={pinned} marker="2019" title={fifa.recognition}>
            <div className="relative aspect-[2/1] max-h-[38svh] w-full"><Picture src={p[0].src} alt={p[0].caption} /></div>
          </Stop>
        </motion.div>
      </div>
    </section>
  );
}

export default function WorkersWelfarePage() {
  const reduce = useReducedMotion();
  const strip = [...p, ...p];

  return (
    <main className="overflow-clip bg-[#F5F2EC] text-[#101914]">
      <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-[#101914] text-white">
        <div className="absolute inset-0 -z-20"><Picture src={hero.image} alt="" /></div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#07100C]/70 via-[#07100C]/30 to-[#07100C]/90" />
        <div className="container-pigeon grid gap-8 pb-12 pt-28 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#E5A9BC]">{band.eyebrow}</p>
            <h1 className="mt-5 whitespace-pre-line text-[clamp(2.7rem,7.5vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.055em]">{hero.title}</h1>
          </div>
          <div>
            <p className="text-sm leading-7 text-white/85 sm:text-base">{hero.subhead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={hero.primary.href} className="inline-flex min-h-12 items-center rounded-full bg-[#8A1538] px-7 text-sm font-medium">{hero.primary.label}</Link>
              <Link href={hero.secondary.href} className="inline-flex min-h-12 items-center rounded-full border border-white/50 px-7 text-sm font-medium">{hero.secondary.label}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bento overview: foundation and key figures */}
      <section className="container-pigeon py-16 sm:py-24">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white p-7 md:col-span-2 lg:row-span-2 lg:p-10">
            <h2 className={h2}>{compliance.title}</h2>
            <p className={`mt-5 ${body}`}>{compliance.intro}</p>
            <ul className="mt-6">
              {compliance.items.map((t) => <li key={t} className="flex gap-3 border-t border-[#101914]/10 py-3.5 text-sm font-medium sm:text-base"><Check size={19} aria-hidden className="shrink-0 text-[#8A1538]" />{t}</li>)}
            </ul>
          </div>
          {proofTiles.map((t, i) => (
            <div key={t.value} className={`flex min-h-52 flex-col justify-between gap-6 p-7 ${["bg-[#8A1538] text-white", "bg-[#EDE7DB]", "bg-[#101914] text-white", "bg-[#E5A9BC]"][i]}`}>
              <p className="text-4xl font-medium tracking-[-0.055em] sm:text-5xl">{t.value}</p>
              <p className="text-sm leading-6">{t.label}</p>
            </div>
          ))}
          <p className="bg-[#101914] p-7 text-lg leading-8 text-white md:col-span-2 lg:p-10">{compliance.insurance}</p>
          <div className="relative min-h-64 md:col-span-2"><Picture src={p[2].src} alt={p[2].caption} /></div>
        </div>

        <div className="mt-16 grid gap-8 sm:mt-24 lg:grid-cols-2 lg:gap-20">
          <h2 className={h2}>{clients.title}</h2>
          <div>
            <p className={body}>{clients.body}</p>
            <ul className="mt-6 flex flex-wrap gap-2">{[...clients.clients, ...clients.requirements].map((t) => <li key={t} className="rounded-full bg-[#8A1538]/10 px-4 py-2 text-sm font-medium text-[#8A1538]">{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <Journey />

      {/* Forum as a yearly cycle of three steps */}
      <section className="container-pigeon py-16 sm:py-24">
        <h2 className={h2}>{forum.title}</h2>
        <ol className="mt-10 grid gap-3 lg:flex lg:h-80">
          {forum.tabs.map((t, i) => (
            <li key={t.key} tabIndex={0} className="group flex flex-col justify-between gap-6 bg-white p-7 transition-all duration-500 hover:bg-[#8A1538] hover:text-white focus:bg-[#8A1538] focus:text-white lg:flex-1 lg:hover:flex-[1.8] lg:focus:flex-[1.8]">
              <span className="text-5xl font-medium opacity-30">{i + 1}</span>
              <div><h3 className="text-2xl font-medium tracking-[-0.03em]">{t.key}</h3><p className={`mt-3 ${body}`}>{t.text}</p></div>
            </li>
          ))}
        </ol>
        <p className={`mt-8 max-w-3xl ${body}`}>{forum.visit}</p>
      </section>

      <section className="relative isolate overflow-hidden py-24 text-white sm:py-36">
        <div className="absolute inset-0 -z-20"><Picture src={p[1].src} alt="" /></div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#101914]/85" />
        <div className="container-pigeon max-w-4xl text-center">
          <h2 className="text-sm font-medium text-[#E5A9BC]">{standard.title}</h2>
          <p className="mt-6 text-xl font-medium leading-relaxed tracking-[-0.02em] sm:text-3xl">{standard.paragraphs[0]}</p>
          <p className={`mx-auto mt-6 max-w-2xl ${body}`}>{standard.paragraphs[1]}</p>
        </div>
      </section>

      {/* Moving photo strip: pauses on hover or focus; swipe if motion is reduced */}
      <section className="overflow-hidden py-16 sm:py-24">
        <h2 className={`container-pigeon ${h2}`}>{gallery.title}</h2>
        <style>{`@keyframes drift{to{transform:translateX(-50%)}}`}</style>
        <div className={reduce ? "mt-10 overflow-x-auto" : "mt-10"}>
          <ul className={`flex w-max ${reduce ? "" : "[animation:drift_60s_linear_infinite] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]"}`}>
            {(reduce ? p : strip).map((ph, i) => (
              <li key={i} aria-hidden={i >= p.length} className="w-[75vw] shrink-0 pr-4 sm:w-96">
                <figure>
                  <a href={ph.src} target="_blank" rel="noreferrer" tabIndex={i >= p.length ? -1 : 0} className="relative block aspect-[3/2] bg-[#101914]"><Picture src={ph.src} alt={ph.caption} className="!object-contain" /></a>
                  <figcaption className="mt-3 text-sm leading-6"><strong className="block text-[#8A1538]">{ph.when}</strong>{ph.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        {closing.map((c, i) => (
          <Link key={c.href} href={c.href} className={`group flex min-h-64 flex-col items-center justify-center gap-4 p-8 text-center text-white ${i ? "bg-[#101914]" : "bg-[#8A1538]"}`}>
            <span className="text-sm opacity-70">{c.label}</span>
            <span className="max-w-md text-2xl font-medium leading-tight sm:text-4xl">{c.text}</span>
            <ArrowUpRight aria-hidden className="transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        ))}
      </section>
    </main>
  );
}