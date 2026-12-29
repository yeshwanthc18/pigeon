
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/animated";
import { heroImage2, sectors } from "@/lib/site-data";

const HERO_IMAGE = "/videos/Industries.mp4";

type Sector = (typeof sectors)[number];

export default function SectorsPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="overflow-hidden bg-[#F5F2EC] text-[#101914]">
      <PageHeader
        title="Sectors We Serve"
        subtitle="Practical expertise. Capable people. Solutions shaped around the demands of every project."
        breadcrumb="Sectors"
        bgImage={HERO_IMAGE}
      />

      {/* Industries */}
      <section
        aria-labelledby="sectors-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="container-pigeon">

          {/* Section heading */}
          <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
                <span className="h-px w-8 bg-[#8A1538]" />
                Our industries
              </p>

              <h2
                id="sectors-heading"
                className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[1.05] tracking-[-0.05em]"
              >
                Industries we{" "}
                <span className="text-[#8A1538]">
                  work across.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#101914]/65 sm:text-right">
              Bringing skilled people, technical expertise and
              reliable support to diverse industries.
            </p>
          </div>

          {/* Two-column industry grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:gap-6">
            {sectors.map((sector, index) => (
              <SectorCard
                key={`${sector.title}-${index}`}
                sector={sector}
                index={index}
                reduceMotion={!!reduceMotion}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Contact CTA */}
      <section
        aria-labelledby="sectors-contact-heading"
        className="pb-16 sm:pb-20 lg:pb-24"
      >
        <div className="container-pigeon">
          <div className="relative isolate overflow-hidden bg-[#101914] text-white">

            {heroImage2 && (
              <img
                src={heroImage2}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
              />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#101914]/95 via-[#101914]/85 to-[#101914]/60"
            />

            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:p-14">
              <div className="min-w-0">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2BACB]">
                  Let's work together
                </p>

                <h2
                  id="sectors-contact-heading"
                  className="font-display max-w-2xl text-[clamp(2rem,4vw,4rem)] font-medium leading-[1.08] tracking-[-0.045em]"
                >
                  Let&apos;s build what comes next.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                  Discover how Pigeon Engineering can support your
                  next project with experienced people and
                  dependable professional services.
                </p>
              </div>

              <Link
                href="/contact"
                className="group inline-flex min-h-14 w-full items-center justify-between gap-5 bg-[#F5F2EC] px-5 py-3 text-sm font-semibold text-[#101914] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-fit"
              >
                <span>Start a conversation</span>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#8A1538] text-white transition-transform group-hover:translate-x-1">
                  <ArrowRight size={17} />
                </span>
              </Link>
            </div>

            <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/15 px-6 py-5 text-[10px] font-medium uppercase tracking-[0.12em] text-white/60 sm:px-10 lg:px-14">
              <span>Pigeon Engineering</span>
              <span>Empowering People. Delivering Excellence.</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* -------------------------------------------------------
   Industry card
------------------------------------------------------- */

function SectorCard({
  sector,
  index,
  reduceMotion,
}: {
  sector: Sector;
  index: number;
  reduceMotion: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = sector.icon;

  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 24,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.65,
        delay: reduceMotion ? 0 : (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex min-h-[190px] overflow-hidden border border-[#101914]/10 bg-white transition-all duration-300 hover:border-[#8A1538]/30 hover:shadow-[0_18px_40px_-30px_rgba(16,25,20,0.4)] sm:min-h-[220px] lg:min-h-[240px]"
    >
      {/* Image: approximately 40% */}
      <div className="relative w-[38%] shrink-0 overflow-hidden bg-[#E8E3DB] sm:w-[40%]">
        {!imageFailed && sector.image ? (
          <motion.img
            src={sector.image}
            alt={sector.title}
            loading={index < 2 ? "eager" : "lazy"}
            decoding="async"
            onError={() => setImageFailed(true)}
            initial={false}
            whileHover={
              reduceMotion
                ? undefined
                : {
                    scale: 1.055,
                  }
            }
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#8A1538]/50">
            <Icon size={36} strokeWidth={1.2} />
          </div>
        )}

        {/* Subtle image overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101914]/20 to-transparent"
        />
      </div>

      {/* Content: approximately 60% */}
      <div className="flex min-w-0 flex-1 flex-col justify-center p-3.5 sm:p-5 lg:p-6">

        {/* Small sector icon */}
        <div className="mb-3 flex items-center gap-2 text-[#8A1538] sm:mb-4">
          <Icon
            size={17}
            strokeWidth={1.6}
            aria-hidden="true"
          />

          <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#101914]/45">
            Industry
          </span>
        </div>

        <h3 className="font-display text-base font-medium leading-[1.2] tracking-[-0.025em] text-[#101914] sm:text-lg lg:text-xl">
          {sector.title}
        </h3>

        <p className="mt-2.5 line-clamp-3 text-[11px] leading-[1.65] text-[#101914]/65 sm:mt-3 sm:text-xs sm:leading-6 lg:text-[13px]">
          {sector.description}
        </p>

        <Link
          href="/contact"
          aria-label={`Enquire about ${sector.title}`}
          className="group/link mt-4 inline-flex w-fit items-center gap-2 text-[10px] font-semibold text-[#101914] transition-colors hover:text-[#8A1538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538] sm:mt-5 sm:text-xs"
        >
          View More

          <ArrowUpRight
            size={14}
            className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </Link>
      </div>
    </motion.article>
  );
}
