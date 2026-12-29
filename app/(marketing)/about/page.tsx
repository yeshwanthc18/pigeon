"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  Building2,
  Check,
  MoveUpRight,
  ShieldCheck,
  Target,
  Eye,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

import {
  PageHeader,
  Reveal,
  AnimatedCounter,
} from "@/components/site/animated";

import {
  values,
  milestones,
  stats,
  certifications,
  dohaSkyline,
  engineersImage,
  heroImage2,
} from "@/lib/site-data";
import OurJourney from "./OurJourney";
import { CertificationsSection } from "./Certifications";
import Leadership from "./Leadership";
import Purpose from "./Purpose";

const CREAM = "#F5F2EC";
const GREEN = "#101914";
const BURGUNDY = "#8A1538";

export default function AboutPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className=" bg-[#F5F2EC] text-[#101914]">
      {/* HERO */}
      <PageHeader
        title="About Pigeon Engineering"
        subtitle="A Qatar-based engineering and services company contributing to the nation's development journey since 2004."
        breadcrumb="About"
        bgImage="/videos/Pigeon.mp4"
      />

      {/* COMPANY STORY */}
      <section className="px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="container-pigeon">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
            {/* Story */}
            <div>
              <Reveal>
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#8A1538]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538] sm:text-xs">
                    Our story
                  </span>
                </div>

                <h2 className="max-w-2xl text-4xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-5xl md:text-6xl">
                  Built on experience.
                  <span className="block text-[#8A1538]">
                    Driven by people.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-8 text-sm leading-7 text-[#101914]/70 sm:text-base sm:leading-8">
                  Pigeon Engineering Projects, Trading & General Services was
                  founded in 2004 with a vision to be part of Qatar's
                  development journey. What began as a modest enterprise has
                  grown across engineering and service sectors.
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-5 text-sm leading-7 text-[#101914]/70 sm:text-base sm:leading-8">
                  Our work spans project support, MEP contract and construction,
                  oil and gas, petrochemical, civil, and electromechanical
                  projects. Strategic business links and technical partnerships
                  help us address demanding project requirements and time-bound
                  delivery.
                </p>
              </Reveal>

              <Reveal delay={0.22}>
                <p className="mt-5 text-sm leading-7 text-[#101914]/70 sm:text-base sm:leading-8">
                  Our company profile highlights a workforce of over 2,500
                  skilled professionals and more than 500 projects delivered
                  across Qatar, supporting requirements ranging from residential
                  construction to industrial projects.
                </p>
              </Reveal>

              <Reveal delay={0.28}>
                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center bg-[#8A1538] text-white">
                      <Building2 size={18} strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">Established 2004</p>
                      <p className="mt-1 text-xs text-[#101914]/50">Qatar</p>
                    </div>
                  </div>

                  <span className="hidden h-9 w-px bg-[#101914]/15 sm:block" />

                  <a
                    href="#our-journey"
                    className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#8A1538]"
                  >
                    Explore our journey
                    <ArrowDownRight
                      size={16}
                      className="transition-transform group-hover:translate-y-1"
                    />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Image */}
            <Reveal delay={0.12}>
              <div className="relative pb-7 pr-5 sm:pb-9 sm:pr-8">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#101914]">
                  <motion.img
                    src={engineersImage}
                    alt="Engineering professionals reviewing project plans"
                    loading="lazy"
                    initial={reduceMotion ? false : { scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reduceMotion ? 0 : 1.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/55 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                      Pigeon Engineering
                    </p>
                    <p className="mt-2 max-w-sm text-xl font-medium leading-snug text-white sm:text-2xl">
                      People, expertise and practical delivery.
                    </p>
                  </div>
                </div>

                {/* Offset frame */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 -z-0 h-2/3 w-2/3 border-b-2 border-r-2 border-[#8A1538]"
                />

                {/* Experience marker */}
                <div className="absolute -left-2 top-8 bg-[#F5F2EC] py-4 pr-5 sm:-left-5 sm:top-12 sm:py-5 sm:pr-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A1538]">
                    Our foundation
                  </p>
                  <p className="mt-1 text-2xl font-medium tracking-tight sm:text-3xl">
                    2004
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATISTICS */}

      <section className="relative isolate overflow-hidden bg-[#101914] px-5 py-20 text-[#F5F2EC] sm:px-8 sm:py-24 md:px-12 md:py-32">
        {/* Background image */}
        <div className="absolute inset-0 -z-20">
          <img
            src={heroImage2}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover object-center opacity-30"
          />
        </div>

        {/* Dark editorial overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101914] via-[#101914]/90 to-[#101914]/65" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(245,242,236,.7) 1px, transparent 1px)",
            backgroundSize: "8.333% 100%",
          }}
        />

        <div className="container-pigeon">
          {/* Heading */}
          <Reveal>
            <div className="grid gap-8 border-b border-white/15 pb-10 md:grid-cols-[1fr_0.55fr] md:items-end md:pb-14">
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#D89BAE]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D89BAE] sm:text-xs">
                    Pigeon at a glance
                  </span>
                </div>

                <h2 className="max-w-3xl text-4xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-5xl md:text-6xl lg:text-7xl">
                  Experience that
                  <span className="block text-white/40">
                    moves projects forward.
                  </span>
                </h2>
              </div>

              <div className="md:justify-self-end md:pb-1">
                <p className="max-w-sm text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                  People, expertise and practical experience come together to
                  support the demands of Qatar&apos;s construction and
                  industrial sectors.
                </p>

                <a
                  href="/about"
                  className="group mt-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F2EC] transition-colors hover:text-[#D89BAE]"
                >
                  Discover our story
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.08}>
                <div
                  className={`group relative flex h-full min-h-[190px] flex-col justify-between py-8 pr-4 sm:min-h-[230px] sm:py-10 sm:pr-8 lg:min-h-[260px] lg:pr-10 ${
                    index % 2 === 0
                      ? "border-r border-white/15 lg:border-r-0"
                      : ""
                  } ${
                    index < 2 ? "border-b border-white/15 lg:border-b-0" : ""
                  } ${
                    index < stats.length - 1
                      ? "lg:border-r lg:border-white/15"
                      : ""
                  } ${index >= 2 ? "pt-8 lg:pt-10" : ""} ${
                    index > 0 ? "pl-5 sm:pl-8 lg:pl-10" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <stat.icon
                      size={22}
                      strokeWidth={1.4}
                      className="text-[#D89BAE] transition-transform duration-500 group-hover:-translate-y-1"
                    />
                  </div>

                  <div className="mt-8">
                    <div className="whitespace-nowrap text-4xl font-medium leading-none tracking-[-0.065em] text-[#F5F2EC] sm:text-5xl md:text-6xl xl:text-7xl">
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix}
                      />
                    </div>

                    <div className="mt-5 flex items-start gap-3">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-[#8A1538] transition-colors duration-300 group-hover:bg-[#D89BAE]" />

                      <p className="max-w-[190px] text-xs leading-5 text-white/60 sm:text-sm sm:leading-6">
                        {stat.label}
                      </p>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 h-px w-0 bg-[#D89BAE] transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>

          {/* Closing statement */}
          <Reveal>
            <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-6 text-white/45">
                Built on experience. Focused on what comes next.
              </p>

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D89BAE]">
                Empowering People. Delivering Excellence.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

   <Purpose />

      {/* COMPANY JOURNEY */}
      <OurJourney />

      {/* LEADERSHIP */}

      <Leadership />
      {/* CERTIFICATIONS */}

      <CertificationsSection />
      {/* CLOSING CTA */}
      <section className="px-5 pb-20 sm:px-8 md:px-12 md:pb-28">
        <div className="container-pigeon">
          <div className="relative isolate overflow-hidden bg-[#8A1538]">
            <img
              src={heroImage2}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
            />

            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101914]/95 via-[#101914]/85 to-[#101914]/65" />

            <div className="relative z-10 grid gap-8 p-7 sm:p-12 md:grid-cols-[1fr_auto] md:items-end md:p-16 lg:p-20">
              <Reveal>
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D89BAE]">
                  The next chapter
                </p>

                <h2 className="max-w-2xl text-3xl font-medium leading-[1.08] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl lg:text-6xl">
                  Let's build what comes next.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                  Explore how Pigeon Engineering can support your next project
                  with engineering, construction, and technical manpower
                  services.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <a
                  href="/contact"
                  className="group inline-flex min-h-14 items-center justify-center gap-4 bg-[#F5F2EC] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#101914] transition-colors hover:bg-white sm:px-8 sm:text-sm"
                >
                  Start a conversation
                  <span className="flex h-8 w-8 items-center justify-center bg-[#8A1538] text-white transition-transform group-hover:translate-x-1">
                    <ArrowRight size={16} />
                  </span>
                </a>
              </Reveal>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-7 py-5 text-[9px] font-medium uppercase tracking-[0.16em] text-white/45 sm:px-12 sm:text-[10px] md:px-16 lg:px-20">
              <span>Pigeon Engineering</span>
              <span>Empowering People. Delivering Excellence.</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
