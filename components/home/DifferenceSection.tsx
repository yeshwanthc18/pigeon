"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ClipboardList, Users, ShieldCheck, Headphones } from "lucide-react";

const steps = [
  { number: "01", title: "Inquiry & Scoping", subtitle: "First, we understand your needs.", description: "We begin by understanding your project requirements, scope of work, timelines, and the skills needed to support your objectives.", category: "Understand the requirement", image: "/images/Inquiry.png", alt: "Engineering professionals discussing project requirements", icon: ClipboardList },
  { number: "02", title: "Resource & Team Deployment", subtitle: "The right people for the right project.", description: "We identify suitable professionals, coordinate resources, and deploy the right team to meet the specific demands of your project.", category: "Build the right team", image: "/images/Resource.png", alt: "Construction and engineering team working on site", icon: Users },
  { number: "03", title: "Delivery & Quality Checks", subtitle: "Execution with attention to detail.", description: "Our focus stays on professional execution, effective coordination, quality standards, and safety throughout the delivery process.", category: "Deliver with confidence", image: "/images/Delivery.png", alt: "Engineering project execution and quality inspection", icon: ShieldCheck },
  { number: "04", title: "Ongoing Support", subtitle: "Our commitment continues.", description: "We maintain communication, respond to evolving requirements, and provide continued support as the project progresses.", category: "Stay connected", image: "/images/Support.png", alt: "Project professionals coordinating ongoing site support", icon: Headphones },
];

const ease = [0.22, 1, 0.36, 1] as const;

function ProcessStep({ step, index, onActive }: { step: (typeof steps)[number]; index: number; onActive: (index: number) => void }) {
  const reducedMotion = useReducedMotion();
  const Icon = step.icon;

  return (
    <motion.article
      onViewportEnter={() => onActive(index)}
      viewport={{ amount: 0.45 }}
      initial={reducedMotion ? false : { opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.75, ease }}
      className="group border-b border-[#101914]/15 pb-14 last:border-b-0 last:pb-0 md:pb-20"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E8E2D8] sm:aspect-[16/9]">
        <Image src={step.image} alt={step.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.045]" priority={index === 0} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/35 via-transparent to-transparent" />
    
     
      </div>
      <div className="pt-7 sm:pt-9">
        <div className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.19em] text-[#8A1538]">
          {/* <span className="h-px w-7 bg-[#8A1538]" /> */}
          <Icon size={15} strokeWidth={1.5} />
          {step.category}
        </div>
        <h3 className="max-w-2xl text-3xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-4xl xl:text-5xl">{step.title}</h3>
        <p className="mt-4 text-base font-medium text-[#101914]/75">{step.subtitle}</p>
        <p className="mt-4 max-w-xl text-sm leading-7 text-[#101914]/55 sm:text-base sm:leading-8">{step.description}</p>
      </div>
    </motion.article>
  );
}

export default function HowWeWork() {
  const [activeStep, setActiveStep] = useState(0);
  return (
    <section id="how-we-work" aria-labelledby="how-we-work-heading" className="relative bg-[#F5F2EC] px-5 py-20 text-[#101914] sm:px-8 md:px-12 md:py-28 lg:py-36">
      <div className="container-pigeon mx-auto">
        <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 xl:gap-24">
          {/* The sticky element is the column child, not the whole grid. */}
          <div className="lg:sticky lg:top-28 lg:self-start xl:top-32">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#8A1538]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538]">How we work / Our process</span>
            </div>
            <h2 id="how-we-work-heading" className="max-w-lg text-4xl font-medium leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-[clamp(2.8rem,4.1vw,4.7rem)]">
              A thoughtful process.<span className="mt-1 block text-[#101914]/35">Built around your project.</span>
            </h2>
            <p className="mt-7 max-w-sm text-sm leading-8 text-[#101914]/60 sm:text-base">From the first conversation to continued support, we bring the right people, expertise, and coordination together at every stage.</p>
            <div className="mt-10 hidden max-w-sm border-t border-[#101914]/15 pt-6 lg:block">
              {/* <div className="mb-5 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#101914]/50">Our process</span>
                <span className="font-mono text-sm text-[#8A1538]">{steps[activeStep].number} <span className="text-[#101914]/30">/ 04</span></span>
              </div> */}
              <div className="grid grid-cols-4 gap-2" aria-label={`Step ${activeStep + 1} of 4`}>
                {steps.map((step, index) => (
                  <div key={step.number} className="h-[3px] overflow-hidden bg-[#101914]/10">
                    <motion.div className="h-full origin-left bg-[#8A1538]" animate={{ scaleX: index <= activeStep ? 1 : 0 }} transition={{ duration: 0.35, ease }} />
                  </div>
                ))}
              </div>
              {/* <div className="mt-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#101914]/40">
                <ArrowDownRight size={16} className="text-[#8A1538]" /> Scroll to explore
              </div> */}
            </div>
          </div>
          <div className="space-y-14 md:space-y-20">
            {steps.map((step, index) => (
              <ProcessStep key={step.number} step={step} index={index} onActive={setActiveStep} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
