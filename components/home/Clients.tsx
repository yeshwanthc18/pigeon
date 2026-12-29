
"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const clientGroups = [
  {
    id: "construction",
    title: "Construction & Civil",
    number: "01",
    clients: [
      { name: "Aktor", logo: "aktor.jpg" },
      { name: "Alu Nasa", logo: "alunasa.jpg" },
      { name: "ALYSJ", logo: "alysj.jpg" },
      { name: "Ashghal", logo: "ashghal.jpg" },
      { name: "ATC", logo: "atc.jpg" },
      { name: "CVC", logo: "cvc.jpg" },
      { name: "DAMAC", logo: "damac.jpg" },
      { name: "DicoTech", logo: "dicotech.jpg" },
      { name: "Fujita", logo: "fujita.jpg" },
      { name: "HBK", logo: "hbk.jpg" },
      { name: "HTE", logo: "hte.jpg" },
      { name: "Hyundai", logo: "hyundai.jpg" },
      { name: "J&P Conspel", logo: "jp-conspel.jpg" },
      { name: "L&T", logo: "lt.jpg" },
      { name: "Midmac", logo: "midmac.jpg" },
      { name: "Mokasco", logo: "mokasco.jpg" },
      { name: "Petroserv", logo: "petroserv.jpg" },
      { name: "Qatar Building Company", logo: "qatar-building-company.jpg" },
      { name: "Qatar Petroleum", logo: "qatar-petroleum.jpg" },
      { name: "QDVC", logo: "qdvc.jpg" },
      { name: "QRC", logo: "qrc.jpg" },
      { name: "Q-Tec Group", logo: "q-tec-group.jpg" },
      { name: "Qatar Rail", logo: "rail.jpg" },
      { name: "Samji Stone", logo: "sam-ji-stone.jpg" },
      { name: "Samsung C&T", logo: "samsung.jpg" },
      { name: "SEG International", logo: "seg.jpg" },
      { name: "Simplex", logo: "simplex.jpg" },
      { name: "TAV Construction", logo: "tac.jpg" },
      { name: "UCC", logo: "ucc.jpg" },
    ],
  },
  {
    id: "hospitality",
    title: "Hospitality & Events",
    number: "02",
    clients: [
      { name: "Carillion", logo: "carillion.jpg" },
      { name: "GAMA", logo: "gama.jpg" },
      { name: "GSIC", logo: "gsic.jpg" },
      { name: "Intertec", logo: "intertec.jpg" },
      { name: "QAFCO", logo: "qafco.jpg" },
      { name: "Qatar Airways", logo: "qatar-airways.jpg" },
    ],
  },
];

function ClientMarquee({
  clients,
  reverse = false,
}: {
  clients: { name: string; logo: string }[];
  reverse?: boolean;
}) {
  return (
    <div className="client-marquee-wrapper relative overflow-hidden">
      <div
        className={`client-marquee-track ${
          reverse ? "reverse" : ""
        }`}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-4 px-2 md:gap-5"
          >
            {clients.map((client) => (
              <div
                key={`${copy}-${client.logo}`}
                className="group flex h-[100px] w-[150px] shrink-0 items-center justify-center rounded-xl border border-[#142019]/[0.07] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#8A1538]/30 hover:shadow-lg md:h-[115px] md:w-[175px] md:p-5"
                title={client.name}
              >
                <Image
                  src={`/images/clients/${client.logo}`}
                  alt={client.name}
                  width={160}
                  height={90}
                  sizes="175px"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F5F2EC] to-transparent md:w-24" />

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F5F2EC] to-transparent md:w-24" />
    </div>
  );
}

export default function ClientsSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5F2EC] py-20 md:py-28">
      <div className="container-pigeon">
        <div className="mb-14 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#8A1538]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A1538]">
                Our Network
              </span>
            </div>

            <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-[#142019] md:text-6xl">
              Trusted by
              <br />
              <span className="text-[#8A1538]">
                industry leaders.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#142019]/60">
              Our relationships span construction, infrastructure,
              hospitality and events — built through collaboration
              across Qatar&apos;s industries.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#142019]/50">
            <span className="h-2 w-2 rounded-full bg-[#8A1538]" />
            {clientGroups.reduce(
              (total, group) => total + group.clients.length,
              0
            )}{" "}
            Trusted Partners
          </div>
        </div>
      </div>

      <div className="space-y-10 md:space-y-12">
        {clientGroups.map((group, index) => (
          <div key={group.id}>
            <div className="container-pigeon mb-5 flex items-center gap-4">
              <span className="text-[10px] font-semibold tracking-[0.15em] text-[#8A1538]">
                {group.number}
              </span>

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#142019]/60">
                {group.title}
              </span>

              <span className="h-px flex-1 bg-[#142019]/10" />

              <span className="text-[10px] font-medium text-[#142019]/40">
                {String(group.clients.length).padStart(2, "0")} Partners
              </span>
            </div>

            <ClientMarquee
              clients={group.clients}
              reverse={index === 1}
            />
          </div>
        ))}
      </div>

      <div className="container-pigeon mt-14">
        <div className="flex flex-col justify-between gap-4 border-t border-[#142019]/15 pt-7 sm:flex-row sm:items-center">
          <p className="max-w-md text-xs leading-6 text-[#142019]/50">
            Strong partnerships. Shared ambitions. Lasting relationships.
          </p>

          <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8A1538]">
            Growing together across Qatar
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </section>
  );
}
