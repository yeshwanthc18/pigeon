"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

type Sector = {
  title: string;
  description: string;
  image: string;
  stats?: { projects?: string | number; scale?: string };
  icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
};

type Props = { sectors: Sector[]; className?: string };
const ease = [0.22, 1, 0.36, 1] as const;

export default function SectorExplorer({ sectors, className = "" }: Props) {
  const [selected, setSelected] = useState(0);
  const reducedMotion = useReducedMotion();
  const active = sectors[Math.min(selected, Math.max(0, sectors.length - 1))];
  if (!active) return null;

  return (
    <section aria-labelledby="sector-explorer-title" className={`bg-[#F5F2EC] py-20 text-[#101914] md:py-28 ${className}`}>
      <div className="container-pigeon">
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease }} className="mb-10 grid gap-6 border-b border-[#101914]/15 pb-9 lg:mb-14 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.18em] text-[#8A1538]"><span className="h-px w-8 bg-[#8A1538]" />Industries served</p>
            <h2 id="sector-explorer-title" className="font-display max-w-2xl text-[clamp(2.6rem,5vw,5rem)] font-medium leading-[1.04] tracking-[-.055em]">Experience across <span className="text-[#8A1538]">every sector.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#101914]/65 md:text-base lg:justify-self-end">Explore the industries we support through people, technical expertise and dependable project delivery.</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-14 xl:gap-20">
          {/* IMAGE: one stable panel; only the photo and caption change. */}
          <div className="min-w-0">
            <div className="relative aspect-[4/4.1] overflow-hidden bg-[#E8E2D8] sm:aspect-[5/4] lg:aspect-[4/4.7] xl:aspect-[5/5.2]">
              <AnimatePresence mode="sync" initial={false}>
                <motion.div key={`${selected}-${active.image}`} className="absolute inset-0" initial={reducedMotion ? false : { opacity: 0, scale: 1.045 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.65, ease }}>
                  {active.image?.trim() ? <Image src={active.image} alt={active.title} fill sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover" priority={selected === 0} /> : <div className="h-full w-full bg-[#DCD5CA]" />}
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101914]/65 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white sm:bottom-9 sm:left-9 sm:right-9">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={active.title} initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reducedMotion ? 0 : 0.3 }}>
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.2em] text-white/75">Our experience</p>
                    <h3 className="font-display text-3xl font-medium tracking-[-.04em] sm:text-4xl">{active.title}</h3>
                  </motion.div>
                </AnimatePresence>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60"><ArrowUpRight size={19} strokeWidth={1.5} /></span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#101914]/55"><span>Industry expertise</span><span>{active.title}</span></div>
          </div>

          {/* SELECTOR: keyboard accessible, no scroll-jacking or sticky container. */}
          <div className="flex min-w-0 flex-col justify-center">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[.17em] text-[#101914]/45">Explore industries</p>
            <div role="tablist" aria-label="Select an industry" className="border-t border-[#101914]/15">
              {sectors.map((sector, index) => {
                const Icon = sector.icon;
                const isActive = index === selected;
                return (
                  <button key={`${sector.title}-${index}`} type="button" role="tab" id={`industry-tab-${index}`} aria-selected={isActive} aria-controls="industry-detail" onClick={() => setSelected(index)} className={`group relative flex w-full items-center gap-4 border-b border-[#101914]/15 py-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8A1538] sm:py-5 ${isActive ? "text-[#101914]" : "text-[#101914]/50 hover:text-[#101914]"}`}>
                    <motion.span layoutId="industry-active-line" className="absolute bottom-0 left-0 top-0 w-[3px] bg-[#8A1538]" style={{ opacity: isActive ? 1 : 0 }} transition={{ duration: 0.25 }} />
                    {Icon && <Icon size={20} strokeWidth={1.5} className={`ml-4 shrink-0 ${isActive ? "text-[#8A1538]" : "text-[#101914]/35"}`} />}
                    <span className={`flex-1 font-display text-lg font-medium tracking-[-.03em] sm:text-xl ${!Icon ? "pl-4" : ""}`}>{sector.title}</span>
                    <ArrowUpRight size={18} className={`mr-2 shrink-0 transition-transform duration-300 ${isActive ? "text-[#8A1538]" : "opacity-30 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"}`} />
                  </button>
                );
              })}
            </div>

            <div id="industry-detail" role="tabpanel" aria-labelledby={`industry-tab-${selected}`} className="min-h-[160px] pt-7" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={active.title} initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reducedMotion ? 0 : 0.35, ease }}>
                  <p className="max-w-lg text-sm leading-7 text-[#101914]/65 sm:text-base">{active.description}</p>
                  {active.stats?.scale && <p className="mt-4 text-sm text-[#101914]/75"><span className="mr-2 font-semibold text-[#8A1538]">Project scale</span>{active.stats.scale}</p>}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#101914]/15 pt-6">
              <Link href="/contact" className="group inline-flex items-center gap-3 bg-[#8A1538] px-6 py-4 text-xs font-semibold uppercase tracking-[.1em] text-white transition-colors hover:bg-[#101914]">Discuss a project <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
              <Link href="/projects" className="group inline-flex items-center gap-2 text-sm font-medium text-[#101914] hover:text-[#8A1538]">View our projects <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
