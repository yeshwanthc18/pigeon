"use client";

import Link from "next/link";
import { ArrowRight, Check, MoveUpRight, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PageHeader, Reveal } from "@/components/site/animated";
import { useGsapReveal } from "@/hooks/use-gsap";
import {
  services,
  refineryImage,
  workerImage,
  handshakeImage,
} from "@/lib/site-data";
import HowWeWork from "../HowWeWork";

const serviceImages = [
  "/image/Civil & MEP Works.jpg.jpeg",
  "/image/Construction Works.jpg.jpeg",
  "/image/Technical Manpower .jpg.jpeg",
  "/image/Cleaning, Hospitality.jpg.jpeg",
  "/image/HR Staffing.jpg.jpeg",
  "/image/Security Services.jpg.jpeg",
];

export default function ServicesPage() {
  const servicesRef = useGsapReveal<HTMLDivElement>({
    stagger: 0.1,
  });

  const reduceMotion = useReducedMotion();

  return (
    <main className="overflow-hidden bg-[#F5F2EC] text-[#101914]">
      {/* PAGE HEADER */}
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive engineering, construction, and manpower solutions for Qatar's construction and energy industries."
        breadcrumb="Services"
        bgImage="/videos/Divisions.mp4"
      />

      {/* INTRODUCTION */}
      <section className="px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="container-pigeon">
          <div className="grid gap-8 border-b border-[#101914]/15 pb-12 md:grid-cols-[1fr_1.1fr] md:items-end md:gap-16 md:pb-16">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#8A1538]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#8A1538] sm:text-xs">
                  What we deliver
                </span>
              </div>

              <h2 className="max-w-xl text-3xl font-medium leading-[1.1] tracking-[-0.04em] sm:text-4xl md:text-5xl">
                Practical expertise.
                <span className="block text-[#8A1538]">
                  Reliable execution.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="max-w-2xl text-sm leading-7 text-[#101914]/65 sm:text-base sm:leading-8">
                From engineering and construction support to skilled manpower,
                our services are designed around the practical demands of
                complex industrial environments. We bring together capable
                people, coordinated delivery, and a commitment to quality and
                safety.
              </p>
            </Reveal>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#101914]/45 sm:text-xs">
              Our capabilities
            </p>

            <p className="text-xs text-[#101914]/50">
              {String(services.length).padStart(2, "0")} service areas
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE SHOWCASE */}
      <section className="px-5 pb-20 sm:px-8 md:pb-28 lg:px-12">
        <div ref={servicesRef} className="container-pigeon">
          <div className="space-y-20 md:space-y-28 lg:space-y-36">
            {services.map((service, i) => {
              const reversed = i % 2 !== 0;
              const image = serviceImages[i % serviceImages.length];

              return (
                <div key={service.title} data-reveal>
                  <Reveal delay={reduceMotion ? 0 : 0.04}>
                    <article className="group grid items-center gap-8 md:gap-12 lg:grid-cols-2 lg:gap-16">
                      {/* IMAGE */}
                      <div
                        className={`relative ${reversed ? "lg:order-2" : ""}`}
                      >
                        <div className="relative aspect-[5/4] overflow-hidden bg-[#101914] sm:aspect-[6/4] lg:aspect-[5/4]">
                          <motion.img
                            src={image}
                            alt={`${service.title} — Pigeon Engineering`}
                            loading={i < 2 ? "eager" : "lazy"}
                            initial={
                              reduceMotion
                                ? false
                                : { scale: 1.08, opacity: 0.7 }
                            }
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: reduceMotion ? 0 : 1,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/70 via-transparent to-[#101914]/10" />

                          {/* Image number */}
                          <div className="absolute left-5 top-5 flex items-center gap-3 sm:left-7 sm:top-7">
                            <span className="flex h-10 w-10 items-center justify-center border border-white/40 text-xs font-semibold text-white backdrop-blur-sm">
                              {String(i + 1).padStart(2, "0")}
                            </span>

                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                              Our expertise
                            </span>
                          </div>

                          {/* Bottom image caption */}
                          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
                            <p className="max-w-xs text-lg font-medium leading-snug text-white sm:text-xl">
                              {service.short}
                            </p>
                          </div>
                        </div>

                        {/* Architectural corner accent */}
                        <div
                          aria-hidden="true"
                          className={`absolute -bottom-2 h-16 w-16 border-b-2 border-[#8A1538] ${
                            reversed
                              ? "left-0 border-l-2"
                              : "right-0 border-r-2"
                          }`}
                        />
                      </div>

                      {/* CONTENT */}
                      <div className={`pt-2 ${reversed ? "lg:order-1" : ""}`}>
                        <div className="mb-6 flex items-center gap-2">
                          <div className=" text-[#8A1538]">
                            <service.icon
                              className="h-5 w-5"
                              strokeWidth={1.5}
                            />
                          </div>

                          <div>
                            {/* <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
                              Service {String(i + 1).padStart(2, '0')}
                            </p> */}

                            <p className="text-xs text-[#101914]/45">
                              Engineering & delivery
                            </p>
                          </div>
                        </div>

                        <h2 className="max-w-xl text-3xl font-medium leading-[1.1] tracking-[-0.035em] sm:text-4xl lg:text-[42px]">
                          <Link
                            href={service.href}
                            className="transition-colors duration-300 hover:text-[#8A1538]"
                          >
                            {service.title}
                          </Link>
                        </h2>

                        <div className="my-6 h-px w-16 bg-[#8A1538]" />

                        <p className="max-w-xl text-sm leading-7 text-[#101914]/65 sm:text-base sm:leading-8">
                          {service.description}
                        </p>

                        {/* FEATURES */}
                        <div className="mt-7 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                          {service.features.map((feature) => (
                            <div
                              key={feature}
                              className="flex items-start gap-3"
                            >
                              <Check
                                size={16}
                                strokeWidth={2}
                                className="mt-0.5 shrink-0 text-[#8A1538]"
                              />

                              <span className="text-xs leading-5 text-[#101914]/75 sm:text-sm">
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-8">
                          <Link
                            href="/contact"
                            className="group/link inline-flex items-center gap-4 border-b border-[#101914]/25 pb-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:border-[#8A1538] hover:text-[#8A1538] sm:text-sm"
                          >
                            Discuss your requirements
                            <span className="flex h-8 w-8 items-center justify-center bg-[#8A1538] text-white transition-transform duration-300 group-hover/link:translate-x-1">
                              <ArrowRight size={15} />
                            </span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DELIVERY PROCESS */}
      <HowWeWork />

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden bg-[#F5F2EC] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="container-pigeon">
          <div className="relative overflow-hidden bg-[#8A1538]">
            {/* Background image */}
            <div className="absolute inset-0 -z-10">
              <img
                src={handshakeImage}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="h-full w-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#101914]/95 via-[#101914]/85 to-[#101914]/55" />
            </div>

            {/* Decorative watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-16 select-none text-[180px] font-semibold leading-none text-white/[0.045] sm:-right-3 sm:-top-24 sm:text-[280px] lg:text-[360px]"
            >
              P
            </div>

            <div className="relative z-10 grid gap-10 p-7 sm:p-12 md:grid-cols-[1fr_auto] md:items-end md:gap-12 md:p-16 lg:p-20">
              <div>
                <Reveal>
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#D89BAE]" />

                    <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-white/70 sm:text-xs">
                      Start a conversation
                    </span>
                  </div>

                  <h2 className="max-w-2xl text-3xl font-medium leading-[1.08] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl lg:text-6xl">
                    Let&apos;s discuss your next project.
                  </h2>

                  <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                    Tell us about your project requirements. Our team can
                    discuss your needs and the services that may be suitable.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.12}>
                <Link
                  href="/contact"
                  className="group inline-flex min-h-14 items-center justify-center gap-4 bg-[#F5F2EC] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#101914] transition-colors hover:bg-white sm:px-8 sm:text-sm"
                >
                  Contact our team
                  <span className="flex h-8 w-8 items-center justify-center bg-[#8A1538] text-white transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </Reveal>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-7 py-5 text-[9px] font-medium uppercase tracking-[0.18em] text-white/45 sm:px-12 sm:text-[10px] md:px-16 lg:px-20">
              <span>Pigeon Engineering</span>
              <span>Empowering People. Delivering Excellence.</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
