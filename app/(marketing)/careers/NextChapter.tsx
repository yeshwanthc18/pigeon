"use client";

import { Reveal } from "@/components/site/animated";
import { Check, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { engineersImage } from "@/lib/site-data";
import Link from "next/link";

const opportunities = [
  "Technical and engineering professionals",
  "Construction and site personnel",
  "Project support and supervisory roles",
];

const NextChapter = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F5F2EC] px-5 py-20 sm:px-8 md:px-12 md:py-28">
      <div className="container-pigeon">
        {/* Section heading */}
        <Reveal>
          <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#8A1538]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538] sm:text-xs">
                  Grow with us
                </span>
              </div>

              <h2 className="max-w-2xl text-4xl font-medium leading-[1.02] tracking-[-0.05em] sm:text-5xl md:text-6xl">
                Your next chapter
                <span className="block text-[#101914]/40">
                  starts with people.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#101914]/60 sm:text-base sm:leading-8">
              Bring your skills, experience and ambition to a team
              contributing to Qatar&apos;s engineering and construction
              sectors.
            </p>
          </div>
        </Reveal>

        {/* Editorial two-column composition */}
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-20">
          {/* Image */}
          <Reveal>
            <div className="group relative min-h-[380px] overflow-hidden bg-[#101914] sm:min-h-[500px] lg:min-h-[600px]">
              <motion.img
                src={engineersImage}
                alt="Engineering professionals working together"
                loading="lazy"
                initial={
                  reduceMotion
                    ? false
                    : { scale: 1.08, opacity: 0.7 }
                }
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/80 via-[#101914]/10 to-transparent" />
              <div className="absolute inset-0 bg-[#101914]/5 transition-colors duration-500 group-hover:bg-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10 md:p-12">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D89BAE]" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D89BAE]">
                    People make the difference
                  </p>
                </div>

                <h3 className="max-w-lg text-3xl font-medium leading-[1.08] tracking-[-0.035em] text-white sm:text-4xl md:text-5xl">
                  Every project begins with the right people.
                </h3>

                <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
                  Skills, collaboration and a shared commitment to
                  delivering work to the right standard.
                </p>
              </div>

              <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center border border-white/35 text-white sm:right-8 sm:top-8">
                <ArrowUpRight size={20} strokeWidth={1.3} />
              </div>
            </div>
          </Reveal>

          {/* Copy and opportunities */}
          <div className="flex flex-col justify-center py-2 lg:py-8">
            <Reveal delay={0.08}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538] sm:text-xs">
                Who we welcome
              </p>

              <h3 className="mt-5 max-w-xl text-3xl font-medium leading-[1.08] tracking-[-0.045em] text-[#101914] sm:text-4xl md:text-[2.8rem]">
                Bring your experience.
                <span className="block text-[#101914]/40">
                  Make a contribution.
                </span>
              </h3>

              <p className="mt-6 max-w-xl text-sm leading-7 text-[#101914]/65 sm:text-base sm:leading-8">
                Whether your background is in engineering, construction,
                technical manpower or project support, we welcome enquiries
                from professionals interested in opportunities at Pigeon
                Engineering.
              </p>
            </Reveal>

            <div className="mt-9 border-t border-[#101914]/15">
              {opportunities.map((item, index) => (
                <Reveal key={item} delay={0.12 + index * 0.06}>
                  <div className="flex items-center gap-4 border-b border-[#101914]/15 py-5">
                    <span className="font-mono text-[10px] tracking-[0.15em] text-[#8A1538]">
                      0{index + 1}
                    </span>

                    <p className="flex-1 text-sm font-medium leading-6 text-[#101914]/80 sm:text-base">
                      {item}
                    </p>

                    <Check
                      size={17}
                      strokeWidth={1.5}
                      className="shrink-0 text-[#8A1538]"
                    />
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.28}>
              <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-6 text-[#101914]/50">
                  Find a role that matches your experience and aspirations.
                </p>

                <Link
                  href="/careers#open-positions"
                  className="group inline-flex min-h-12 items-center justify-center gap-5 self-start bg-[#8A1538] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#101914] sm:self-auto"
                >
                  Explore openings
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NextChapter;
