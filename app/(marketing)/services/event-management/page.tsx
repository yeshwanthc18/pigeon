"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Factory,
  Building2,
  Hotel,
  TrainFront,
  Wrench,
  Zap,
  Wind,
  Droplets,
  Flame,
  Settings,
  ShieldCheck,
  HardHat,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import { PageHeader, Reveal } from "@/components/site/animated";
import { refineryImage, handshakeImage } from "@/lib/site-data";

const divisionName = "Cleaning, Hospitality & Facility Management";

const capabilities = [
  {
    title: "HVAC Systems",
    description:
      "Mechanical ventilation, air-conditioning and climate-control systems for building environments.",
    icon: Wind,
  },
  {
    title: "Electrical Installations",
    description:
      "Electrical infrastructure, power distribution and building electrical installations.",
    icon: Zap,
  },
  {
    title: "Plumbing & Drainage",
    description:
      "Water supply, drainage and plumbing installations for building operations.",
    icon: Droplets,
  },
  {
    title: "Fire Protection",
    description:
      "Fire protection and safety systems designed around project requirements.",
    icon: Flame,
  },
  {
    title: "Low Current Systems",
    description:
      "Integrated low-current systems supporting building functionality and operations.",
    icon: Settings,
  },
  {
    title: "Testing & Commissioning",
    description:
      "System testing, inspection and commissioning as part of technical project delivery.",
    icon: ShieldCheck,
  },
];

const sectors = [
  {
    id: "industrial",
    title: "Energy & Industrial",
    subtitle: "Industrial environments",
    description:
      "Engineering support for oil and gas, petrochemical, power and other industrial project environments.",
    image: "/images/engineer.png",
    icon: Factory,
  },
  {
    id: "infrastructure",
    title: "Infrastructure & Transport",
    subtitle: "Large-scale infrastructure",
    description:
      "Technical solutions for transport networks, metro facilities, airports and major infrastructure developments.",
    image: "/images/metro.jpg",
    icon: TrainFront,
  },
  {
    id: "commercial",
    title: "Commercial Developments",
    subtitle: "Commercial buildings",
    description:
      "Building systems and engineering services for offices, retail spaces, malls and mixed-use developments.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400",
    icon: Building2,
  },
  {
    id: "hospitality",
    title: "Hospitality & Residential",
    subtitle: "People-focused spaces",
    description:
      "MEP solutions for hotels, residential developments, hospitals and community facilities.",
    image: "/images/Industries4.jpeg",
    icon: Hotel,
  },
];

const complianceItems = [
  {
    title: "Health, Safety & Environment",
    description:
      "Safety-conscious planning and working practices across engineering and construction environments.",
  },
  {
    title: "Quality Management",
    description:
      "Quality-focused execution and coordination throughout project activities.",
  },
  {
    title: "Technical Standards",
    description:
      "Technical requirements and applicable project specifications guide the delivery process.",
  },
];

export default function ServicesPage() {
  const [activeSector, setActiveSector] = useState(0);
  const [activeCapability, setActiveCapability] = useState(0);
  const [complianceOpen, setComplianceOpen] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  const selectedSector = sectors[activeSector];
  const SelectedSectorIcon = selectedSector.icon;

  return (
    <main className="overflow-hidden bg-[#F5F2EC] text-[#101914]">
      {/* HERO */}
      <section className="relative">
        <PageHeader
          title={divisionName}
          subtitle="Integrated engineering and construction solutions for the buildings, infrastructure and industries shaping Qatar."
          breadcrumb="Services"
          bgImage="/videos/HR Staffing.mp4"
        />
      </section>

      {/* OVERVIEW */}
      <section className="px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="container-pigeon">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-9 bg-[#8A1538]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A1538]">
                  The division
                </span>
              </div>

              <h2 className="max-w-xl text-4xl font-medium leading-[1.04] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
                Engineering the
                <span className="block text-[#8A1538]">spaces we live in.</span>
              </h2>

              <p className="mt-8 max-w-lg text-sm leading-7 text-[#101914]/65 sm:text-base sm:leading-8">
                Pigeon Engineering provides mechanical, electrical and plumbing
                solutions for residential, commercial and industrial projects.
                The division supports the installation and integration of
                essential building systems.
              </p>

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#101914]/65 sm:text-base sm:leading-8">
                Its service scope includes HVAC, electrical, plumbing and
                drainage, fire protection and low-current systems, together with
                testing and commissioning. These capabilities support the
                technical requirements of diverse project environments.
              </p>

              <Link
                href={`/contact?division=${encodeURIComponent(divisionName)}`}
                className="group mt-9 inline-flex items-center gap-4 border-b border-[#101914]/20 pb-3 text-xs font-semibold uppercase tracking-[0.13em] transition-colors hover:border-[#8A1538] hover:text-[#8A1538]"
              >
                Discuss your project
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative">
                <div className="relative aspect-[5/4] overflow-hidden bg-[#101914]">
                  <motion.img
                    src="/images/01.png"
                    alt="Engineering professional reviewing technical drawings"
                    loading="lazy"
                    whileHover={reduceMotion ? undefined : { scale: 1.035 }}
                    transition={{ duration: 0.7 }}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-7 left-7 right-7">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                      Engineering & delivery
                    </span>
                    <p className="mt-3 max-w-md text-2xl font-medium leading-tight text-white sm:text-3xl">
                      Integrated systems.
                      <span className="block text-white/65">
                        Coordinated expertise.
                      </span>
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 hidden h-24 w-24 border-b border-l border-[#8A1538]/50 lg:block" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="bg-white px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="container-pigeon">
          <Reveal>
            <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#8A1538]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A1538]">
                    What we deliver
                  </span>
                </div>
                <h2 className="max-w-xl text-4xl font-medium leading-[1.04] tracking-[-0.05em] sm:text-5xl">
                  Our technical
                  <span className="block text-[#8A1538]">capabilities.</span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-7 text-[#101914]/60 sm:text-base">
                Explore the engineering disciplines that come together to
                support each project.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* Interactive capability navigation */}
            <div className="border-t border-[#101914]/15">
              {capabilities.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeCapability === index;

                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveCapability(index)}
                    className={`group flex w-full items-center justify-between gap-4 border-b border-[#101914]/15 py-5 text-left transition-colors ${
                      isActive
                        ? "text-[#8A1538]"
                        : "text-[#101914]/65 hover:text-[#101914]"
                    }`}
                    aria-pressed={isActive}
                  >
                    <span className="flex items-center gap-4">
                      <Icon
                        size={19}
                        strokeWidth={1.5}
                        className={
                          isActive ? "text-[#8A1538]" : "text-[#101914]/40"
                        }
                      />
                      <span className="text-sm font-medium sm:text-base">
                        {item.title}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={17}
                      className={`shrink-0 transition-transform ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5"
                          : "text-[#101914]/35 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Selected capability detail */}
            <div className="flex min-h-[320px] flex-col justify-center bg-[#F5F2EC] p-7 sm:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCapability}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {(() => {
                    const Icon = capabilities[activeCapability].icon;
                    return (
                      <div className="mb-8 flex h-14 w-14 items-center justify-center border border-[#8A1538]/25 text-[#8A1538]">
                        <Icon size={25} strokeWidth={1.4} />
                      </div>
                    );
                  })()}

                  <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#8A1538]">
                    Engineering capability
                  </span>

                  <h3 className="mt-4 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
                    {capabilities[activeCapability].title}
                  </h3>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-[#101914]/65 sm:text-base sm:leading-8">
                    {capabilities[activeCapability].description}
                  </p>

                  <Link
                    href={`/contact?division=${encodeURIComponent(divisionName)}&service=${encodeURIComponent(capabilities[activeCapability].title)}`}
                    className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.13em] text-[#8A1538]"
                  >
                    Enquire about this service
                    <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES — INTERACTIVE IMAGE SELECTOR */}
      <section className="px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="container-pigeon">
          <div className="mb-12 grid gap-7 md:grid-cols-[1fr_0.7fr] md:items-end">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#8A1538]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A1538]">
                  Sector fit
                </span>
              </div>

              <h2 className="max-w-xl text-4xl font-medium leading-[1.04] tracking-[-0.05em] sm:text-5xl">
                Across industries.
                <span className="block text-[#8A1538]">
                  Built around needs.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-md text-sm leading-7 text-[#101914]/60 sm:text-base sm:leading-8">
                Explore the different environments where our engineering
                capabilities can support project requirements.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
            <div className="flex flex-col border-t border-[#101914]/15">
              {sectors.map((sector, index) => {
                const Icon = sector.icon;
                const isActive = activeSector === index;

                return (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => setActiveSector(index)}
                    aria-pressed={isActive}
                    className={`flex items-center justify-between gap-4 border-b border-[#101914]/15 py-6 text-left transition-colors ${
                      isActive
                        ? "text-[#8A1538]"
                        : "text-[#101914]/55 hover:text-[#101914]"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <Icon size={20} strokeWidth={1.4} />
                      <span>
                        <span className="block text-sm font-medium sm:text-base">
                          {sector.title}
                        </span>
                        <span className="mt-1 block text-[10px] uppercase tracking-[0.12em] text-[#101914]/40">
                          {sector.subtitle}
                        </span>
                      </span>
                    </span>

                    <ArrowUpRight size={17} />
                  </button>
                );
              })}
            </div>

            <div className="relative min-h-[400px] overflow-hidden bg-[#101914] sm:min-h-[500px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedSector.id}
                  src={selectedSector.image}
                  alt={selectedSector.title}
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/90 via-[#101914]/20 to-transparent" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSector.id + "-content"}
                  initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.35 }}
                  className="absolute bottom-0 left-0 right-0 p-7 sm:p-10"
                >
                  <div className="mb-5 flex items-center gap-3 text-white/70">
                    <SelectedSectorIcon size={19} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                      Industry application
                    </span>
                  </div>

                  <h3 className="max-w-lg text-3xl font-medium leading-tight text-white sm:text-4xl">
                    {selectedSector.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
                    {selectedSector.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT EXPERIENCE */}
      <section className="bg-[#101914] px-5 py-20 text-[#F5F2EC] sm:px-8 md:px-12 md:py-28">
        <div className="container-pigeon">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#D89BAE]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D89BAE]">
                  Featured project experience
                </span>
              </div>

              <h2 className="max-w-lg text-4xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl">
                Experience shaped
                <span className="block text-white/45">by real projects.</span>
              </h2>

              <p className="mt-7 max-w-md text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
                Discover the projects and industries connected to Pigeon
                Engineering's wider project experience.
              </p>

              <Link
                href="/projects"
                className="mt-8 inline-flex items-center gap-3 border-b border-white/25 pb-3 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:border-[#D89BAE] hover:text-[#D89BAE]"
              >
                Explore all projects
                <ArrowUpRight size={17} />
              </Link>
            </Reveal>

            <Reveal delay={0.1}>
              <Link
                href="/projects"
                className="group relative block min-h-[360px] overflow-hidden bg-[#24332A] sm:min-h-[470px]"
              >
                <motion.img
                  src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1400"
                  alt="Large-scale construction project environment"
                  loading="lazy"
                  whileHover={reduceMotion ? undefined : { scale: 1.045 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0 h-full w-full object-cover opacity-85"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/90 via-transparent to-[#101914]/10" />

                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-5 sm:bottom-9 sm:left-9 sm:right-9">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D89BAE]">
                      Project portfolio
                    </span>
                    <h3 className="mt-3 text-2xl font-medium text-white sm:text-3xl">
                      Explore our work
                    </h3>
                  </div>

                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#F5F2EC] text-[#101914] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowUpRight size={21} />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* COMPLIANCE — EXPANDABLE */}
      <section className="bg-white px-5 py-20 sm:px-8 md:px-12 md:py-24">
        <div className="container-pigeon">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#8A1538]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A1538]">
                  Responsible delivery
                </span>
              </div>

              <h2 className="max-w-md text-4xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl">
                Quality, safety
                <span className="block text-[#8A1538]">
                  and responsibility.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#101914]/60 sm:text-base sm:leading-8">
                Our approach to engineering delivery considers the importance of
                safety, quality and applicable technical requirements.
              </p>
            </Reveal>

            <div className="border-t border-[#101914]/15">
              {complianceItems.map((item, index) => {
                const isOpen = complianceOpen === index;

                return (
                  <div
                    key={item.title}
                    className="border-b border-[#101914]/15"
                  >
                    <button
                      type="button"
                      onClick={() => setComplianceOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-5 py-6 text-left"
                    >
                      <span className="flex items-center gap-4">
                        <ShieldCheck
                          size={20}
                          strokeWidth={1.4}
                          className="text-[#8A1538]"
                        />
                        <span className="text-base font-medium sm:text-lg">
                          {item.title}
                        </span>
                      </span>

                      <ChevronDown
                        size={19}
                        className={`shrink-0 text-[#8A1538] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-xl pb-7 pl-9 text-sm leading-7 text-[#101914]/60">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* DIVISION CTA */}
      <section className="px-5 py-16 sm:px-8 md:px-12 md:py-24">
        <div className="container-pigeon">
          <div className="relative isolate overflow-hidden bg-[#8A1538]">
            <img
              src={handshakeImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
            />

            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101914]/95 via-[#101914]/85 to-[#101914]/60" />

            <div className="relative z-10 flex flex-col items-center gap-8 p-7 text-center sm:p-12 md:p-16 lg:p-20">
              {" "}
              <Reveal>
                <h2 className="max-w-2xl text-3xl font-medium leading-[1.08] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl lg:text-6xl">
                  Have an engineering requirement?
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                  Share your MEP or construction requirements with our team and
                  start a conversation about your project.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <Link
                  href={`/contact?division=${encodeURIComponent(divisionName)}`}
                  className="group inline-flex min-h-14 items-center justify-center gap-4 bg-[#F5F2EC] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#101914] transition-colors hover:bg-white sm:px-8 sm:text-sm"
                >
                  Request {divisionName} Services
                  <span className="flex h-9 w-9 items-center justify-center bg-[#8A1538] text-white transition-transform group-hover:translate-x-1">
                    <ArrowRight size={17} />
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
