"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/site/animated";

const clientGroups = [
  {
    id: "construction",
    title: "Construction & Civil",
    number: "01",
    clients: [
      "Samsung C&T",
      "Galfar / Al Misnad",
      "HBK Contracting",
      "Tekfen Construction",
      "Hyundai Engineering & Construction",
      "J&P / Conspel Qatar JV",
      "ALYSJ JV",
      "SEG Qatar",
      "Qatar Rail",
      "Qatar Energy",
      "QAFCO",
      "QDVC",
      "Sinohydro Corporation",
    ],
  },
  {
    id: "hospitality",
    title: "Hospitality & Events",
    number: "02",
    clients: [
      "Qatar Star Services (QSS)",
      "Marriott Marquis City Center Doha",
      "Sheraton Grand Doha",
      "InterContinental Doha Beach & Spa",
      "Marsa Malaz Kempinski",
      "Kofler Group",
      "Aspire Katara Hospitality",
      "G4S / Allied Universal",
      "GL Events",
      "STAR Services",
      "Larsen & Toubro",
      "UCC",
      "Gulf Contracting Company",
    ],
  },
];

export default function ClientLogos() {
  const [activeCategory, setActiveCategory] = useState("all");
  const reduceMotion = useReducedMotion();

  const visibleGroups =
    activeCategory === "all"
      ? clientGroups
      : clientGroups.filter((group) => group.id === activeCategory);

  return (
    <section className="relative overflow-hidden bg-[#F5F2EC] px-5 py-20 sm:px-8 sm:py-24 md:px-12 md:py-28">
      <div className="container-pigeon">
        {/* Heading */}
        <Reveal>
          <div className="grid gap-8 border-b border-[#101914]/15 pb-10 md:grid-cols-[1fr_0.7fr] md:items-end md:pb-14">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#8A1538]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538]">
                  Our network
                </span>
              </div>

              <h2 className="max-w-3xl text-4xl font-medium leading-[1.04] tracking-[-0.055em] sm:text-5xl md:text-6xl">
                Trusted names.
                <span className="block text-[#101914]/40">
                  Shared ambitions.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#101914]/55 sm:text-base sm:leading-8 md:justify-self-end">
              We value the relationships we build with organizations across
              construction, civil engineering, hospitality, and events.
            </p>
          </div>
        </Reveal>

        {/* Category filters */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 py-8">
            {[
              { id: "all", label: "All organisations" },
              { id: "construction", label: "Construction & Civil" },
              { id: "hospitality", label: "Hospitality & Events" },
            ].map((category) => {
              const selected = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={selected}
                  className={`px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                    selected
                      ? "bg-[#8A1538] text-white"
                      : "border border-[#101914]/15 text-[#101914]/55 hover:border-[#8A1538] hover:text-[#8A1538]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}

            <span className="ml-auto hidden font-mono text-xs text-[#101914]/35 sm:block">
              26 ORGANISATIONS
            </span>
          </div>
        </Reveal>

        {/* Client groups */}
        <div className="space-y-14">
          {visibleGroups.map((group) => (
            <Reveal key={group.id}>
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-[#101914]/15 pb-4">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#8A1538]">
                      {group.number}
                    </span>

                    <h3 className="text-sm font-semibold uppercase tracking-[0.13em] text-[#101914] sm:text-base">
                      {group.title}
                    </h3>
                  </div>

                  <span className="font-mono text-[10px] text-[#101914]/40">
                    {String(group.clients.length).padStart(2, "0")} CLIENTS
                  </span>
                </div>

                <motion.div
                  layout
                  className="grid grid-cols-2 gap-px overflow-hidden border border-[#101914]/10 bg-[#101914]/10 sm:grid-cols-3 lg:grid-cols-4"
                >
                  {group.clients.map((client, index) => (
                    <motion.div
                      layout
                      key={client}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.35,
                        delay: reduceMotion ? 0 : index * 0.025,
                      }}
                      className="group flex min-h-[110px] items-center justify-center bg-white px-4 py-7 text-center transition-colors duration-300 hover:bg-[#101914] sm:min-h-[130px] sm:px-6"
                    >
                      <span className="max-w-[210px] text-sm font-semibold leading-snug tracking-[-0.025em] text-[#101914]/65 transition-colors duration-300 group-hover:text-white sm:text-base">
                        {client}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Footer note */}
        <Reveal>
          <div className="mt-12 flex flex-col gap-3 border-t border-[#101914]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-6 text-[#101914]/45">
              Organisations listed across our construction, civil,
              hospitality, and events network.
            </p>

            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8A1538]">
              Built on relationships
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}