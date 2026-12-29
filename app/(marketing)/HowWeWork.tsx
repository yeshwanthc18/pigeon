"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ShieldCheck } from "lucide-react";

/* Adjust animation speed and panel proportions here. */
const CONFIG = {
  imageDuration: 0.65, // Seconds for the background crossfade
  textDuration: 0.25, // Seconds for step text and accordion transitions
  imageHeight: "clamp(12rem, 26vw, 22rem)",
} as const;

// Use your existing service photos. Replace the Event Management placeholder
// with the dedicated event photograph once it is available.
const SERVICE_IMAGES: Record<string, string> = {
  "/services/construction": "/image/Construction Works.jpg.jpeg",
  "/services/construction-works": "/image/Construction Works.jpg.jpeg",
  "/services/mep": "/image/Civil & MEP Works.jpg.jpeg",
  "/services/technical-manpower": "/image/Technical Manpower .jpg.jpeg",
  "/services/hr-staffing": "/image/HR Staffing.jpg.jpeg",
  "/services/hospitality": "/image/Cleaning, Hospitality.jpg.jpeg",
  "/services/event-management": "/images/al-bayt.jpg",
  "/services/facility-management": "/image/Cleaning, Hospitality.jpg.jpeg",
  "/services/security": "/image/Security Services.jpg.jpeg",
};

// On the homepage, the photo changes with the active process step.
const STEP_IMAGES = [
  SERVICE_IMAGES["/services/construction"],
  SERVICE_IMAGES["/services/technical-manpower"],
  SERVICE_IMAGES["/services/mep"],
  SERVICE_IMAGES["/services/facility-management"],
] as const;

type HowWeWorkProps = {
  /** Optional: lock the visual to a particular service on any page. */
  serviceHref?: string;
  /** Optional: override all image selection with a custom local image. */
  backgroundImage?: string;
};

const processSteps = [
  {
    step: "01",
    title: "Understand the Scope",
    desc: "We begin by understanding project requirements, priorities, timelines, and the expertise needed to support successful delivery.",
    tag: "01 - Discover",
  },
  {
    step: "02",
    title: "Plan & Coordinate",
    desc: "We align people, resources, and project expectations to establish a clear and coordinated approach before execution.",
    tag: "02 - Prepare",
  },
  {
    step: "03",
    title: "Execute with Precision",
    desc: "Our focus stays on professional execution, effective coordination, and maintaining quality and safety throughout the work.",
    tag: "03 - Deliver",
  },
  {
    step: "04",
    title: "Review & Improve",
    desc: "We maintain accountability through ongoing communication, progress reviews, and attention to project requirements.",
    tag: "04 - Refine",
  },
];

export default function HowWeWork({
  serviceHref,
  backgroundImage,
}: HowWeWorkProps = {}) {
  const [activeStep, setActiveStep] = useState(0);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const id = useId();

  const servicePath = (serviceHref || pathname || "").replace(/\/+$/, "");
  const photo = backgroundImage?.trim() || SERVICE_IMAGES[servicePath] || STEP_IMAGES[activeStep];
  const textDuration = reduceMotion ? 0 : CONFIG.textDuration;

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="relative isolate bg-[#101914] px-4 py-16 text-[#F5F2EC] sm:px-6 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="container-pigeon relative mx-auto w-full min-w-0">
        {/* Keep the heading and introduction in normal document flow. */}
        <header className="grid min-w-0 gap-6 border-b border-white/15 pb-8 md:pb-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:items-end lg:gap-10">
          <div className="min-w-0">
            <div className="mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#D89BAE]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#D89BAE] sm:text-xs">
                How we work
              </span>
            </div>
            <h2 id={`${id}-heading`} className="max-w-3xl break-words text-[clamp(2rem,4.7vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.05em]">
              Clarity in planning.
              <span className="mt-1 block text-white/50">Confidence in delivery.</span>
            </h2>
          </div>
          <div className="min-w-0 max-w-md lg:justify-self-end lg:pb-1">
            <p className="text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              A considered process that brings people, planning, and execution together to meet project expectations.
            </p>
            <div className="mt-4 flex items-start gap-2 text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-white/55">
              <ArrowDownRight aria-hidden="true" size={15} className="mt-px shrink-0" />
              <span>Four steps. One clear direction.</span>
            </div>
          </div>
        </header>

        {/* Desktop: two aligned columns. Tablet/mobile: natural vertical flow. */}
        <div className="mt-8 grid min-w-0 items-start gap-8 lg:mt-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10 xl:gap-16">
          {/* LEFT: background image and active process step. */}
          <div className="relative isolate flex min-w-0 flex-col rounded-sm border border-white/15 bg-[#16231B] p-5 sm:p-8 lg:p-7 xl:p-9">
            {/* Only the decorative photo layer is clipped. Content is never clipped. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
              <div className="absolute inset-x-0 top-0" style={{ height: CONFIG.imageHeight, maxHeight: "100%" }}>
                <AnimatePresence initial={false}>
                  <motion.div
                    key={photo}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : CONFIG.imageDuration, ease: "easeInOut" }}
                  >
                    {/* Contain preserves the complete photo instead of cropping it. */}
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 520px, (min-width: 1024px) 45vw, 100vw"
                      className="object-contain object-top"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-b from-[#101914]/70 via-[#101914]/20 to-[#16231B]" />
              </div>
            </div>

            <div className="flex min-w-0 items-center justify-between gap-3">
              <span className="text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-white/90">
                Our approach
              </span>
              <ShieldCheck aria-hidden="true" size={23} strokeWidth={1.5} className="shrink-0 text-[#F2B9C9]" />
            </div>

            {/* Responsive visual breathing room. No fixed card height. */}
            <div aria-hidden="true" className="min-h-[clamp(5rem,13vw,9rem)]" />

            {/* All four text blocks share one grid cell. Hidden blocks reserve
                space for the longest copy, preventing card-height jumping. */}
            <div className="grid min-w-0" aria-live="polite" aria-atomic="true">
              {processSteps.map((item, index) => {
                const selected = activeStep === index;
                return (
                  <motion.div
                    key={item.step}
                    aria-hidden={!selected}
                    initial={false}
                    animate={{ opacity: selected ? 1 : 0, y: selected || reduceMotion ? 0 : 5 }}
                    transition={{ duration: textDuration, ease: "easeOut" }}
                    className={`col-start-1 row-start-1 min-w-0 self-end ${selected ? "relative z-10" : "invisible pointer-events-none"}`}
                  >
                    <p className="font-mono text-[clamp(3.5rem,6vw,5.5rem)] font-light leading-none tracking-[-0.07em] text-[#F2B9C9]">
                      {item.step}
                    </p>
                    <p className="mt-4 break-words text-xl font-medium leading-tight tracking-tight sm:text-2xl">
                      {item.title}
                    </p>
                    <p className="mt-3 max-w-md break-words text-sm leading-7 text-white/75">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div role="group" aria-label="Choose a process step" className="mt-5 grid grid-cols-4 gap-2 sm:mt-6 sm:gap-3">
              {processSteps.map((item, index) => (
                <button
                  key={item.step}
                  type="button"
                  aria-label={`Show step ${item.step}: ${item.title}`}
                  aria-pressed={activeStep === index}
                  onClick={() => setActiveStep(index)}
                  className="group flex min-h-11 min-w-0 cursor-pointer items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D89BAE]"
                >
                  <span className="block h-[2px] w-full overflow-hidden bg-white/25 transition-colors group-hover:bg-white/50">
                    <motion.span
                      className="block h-full w-full origin-left bg-[#F2B9C9]"
                      initial={false}
                      animate={{ scaleX: activeStep === index ? 1 : 0 }}
                      transition={{ duration: textDuration }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: preserve the original interactive four-step timeline. */}
          <div className="min-w-0 border-t border-white/15">
            {processSteps.map((item, index) => {
              const isActive = activeStep === index;
              const buttonId = `${id}-step-${index}`;
              const panelId = `${id}-panel-${index}`;
              return (
                <div key={item.step} className="min-w-0 border-b border-white/15">
                  <h3 className="min-w-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => setActiveStep(index)}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") setActiveStep(index);
                      }}
                      className="group grid w-full min-w-0 cursor-pointer grid-cols-[2.25rem_minmax(0,1fr)_1.125rem] items-start gap-3 py-6 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D89BAE] sm:grid-cols-[2.75rem_minmax(0,1fr)_1.25rem] sm:gap-5 sm:py-8"
                    >
                      <span className={`flex h-9 w-9 items-center justify-center border text-xs font-medium tabular-nums transition-colors duration-300 sm:h-11 sm:w-11 ${isActive ? "border-[#D89BAE] bg-[#D89BAE] text-[#101914]" : "border-white/25 text-white/65 group-hover:border-white/50 group-hover:text-white"}`}>
                        {item.step}
                      </span>
                      <span className="block min-w-0 pt-0.5">
                        <span className={`mb-2 block break-words text-[9px] font-semibold uppercase leading-relaxed tracking-[0.16em] sm:text-[10px] ${isActive ? "text-[#D89BAE]" : "text-white/50"}`}>
                          {item.tag}
                        </span>
                        <span className={`block break-words text-lg font-medium leading-tight tracking-tight transition-colors duration-300 sm:text-2xl ${isActive ? "text-white" : "text-white/75 group-hover:text-white"}`}>
                          {item.title}
                        </span>
                      </span>
                      <ArrowRight aria-hidden="true" size={18} strokeWidth={1.5} className={`mt-2 shrink-0 transition-colors duration-300 ${isActive ? "text-[#D89BAE]" : "text-white/40 group-hover:text-[#D89BAE]"}`} />
                    </button>
                  </h3>
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isActive}
                    initial={false}
                    animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: textDuration, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="min-w-0 pb-6 pl-[3rem] pr-2 sm:pb-8 sm:pl-[4rem] sm:pr-8">
                      <p className="max-w-xl break-words text-sm leading-7 text-white/70 sm:text-base">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        <footer className="mt-10 flex min-w-0 flex-col gap-4 border-t border-white/15 pt-6 sm:mt-14 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex min-w-0 items-center gap-3">
            <ShieldCheck aria-hidden="true" size={18} strokeWidth={1.4} className="shrink-0 text-[#D89BAE]" />
            <span className="break-words text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-white/65 sm:text-xs">
              Quality, safety and accountability
            </span>
          </div>
          <span className="min-w-0 break-words text-[10px] uppercase leading-relaxed tracking-[0.13em] text-white/50 md:text-right">
            Empowering People. Delivering Excellence.
          </span>
        </footer>
      </div>
    </section>
  );
}
