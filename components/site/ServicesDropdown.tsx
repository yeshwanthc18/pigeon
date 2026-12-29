"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type MenuService = {
  title: string;
  href: string;
  image: string;
  description?: string;
};

type Props = {
  servicesOpen: boolean;
  services: readonly MenuService[];
  onNavigate?: () => void;
};

// The parent header row MUST be relative; the Divisions wrapper MUST be static.
// This centers the dropdown on the header rather than the Divisions button.
export default function ServicesDropdown({ servicesOpen, services, onNavigate }: Props) {
  const [activeHref, setActiveHref] = useState<string>("");
  const active = services.find((service) => service.href === activeHref) ?? services[0];

  return (
    <div
      id="services-mega-menu"
      hidden={!servicesOpen}
      className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
      style={{ width: "min(850px, calc(100% - 32px))" }}
    >
      <div
        data-lenis-prevent
        className="max-h-[calc(100dvh-104px)] overflow-y-auto overscroll-contain border border-[#101914]/10 bg-[#F5F2EC] shadow-[0_24px_70px_rgba(16,25,20,0.18)]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#101914]/10 px-5 py-4 sm:px-6">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A1538]">
            <span aria-hidden="true" className="h-px w-6 bg-[#8A1538]" /> Our divisions
          </p>
          <Link href="/services" onClick={onNavigate} className="inline-flex items-center gap-2 text-xs font-medium text-[#101914] hover:text-[#8A1538]">
            View all <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="min-w-0 py-2">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                onMouseEnter={() => setActiveHref(service.href)}
                onFocus={() => setActiveHref(service.href)}
                onClick={onNavigate}
                className={`group flex min-h-12 min-w-0 items-center justify-between gap-3 border-l-[3px] px-5 py-3 text-sm leading-5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#8A1538] ${active?.href === service.href ? "border-[#8A1538] bg-white/80 font-medium text-[#101914]" : "border-transparent text-[#101914]/75 hover:bg-white/60 hover:text-[#101914]"}`}
              >
                <span className="min-w-0 break-words">{service.title}</span>
                <ArrowRight aria-hidden="true" size={16} className={`shrink-0 transition-colors ${active?.href === service.href ? "text-[#8A1538]" : "text-[#101914]/30"}`} />
              </Link>
            ))}
          </div>
          {active && (
            <div className="relative m-3 ml-0 min-h-[220px] min-w-0 overflow-hidden bg-[#E9E3DA]">
              <Image key={active.image} src={active.image} alt="" fill sizes="420px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/90 via-[#101914]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/75">Pigeon Engineering</p>
                <h3 className="font-display text-2xl font-medium leading-tight tracking-tight">{active.title}</h3>
                {active.description && <p className="mt-2 line-clamp-3 text-xs leading-5 text-white/85">{active.description}</p>}
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#101914]/10 px-5 py-3 sm:px-6">
          <span className="text-[11px] text-[#101914]/65">Empowering People. Delivering Excellence.</span>
          <Link href="/contact" onClick={onNavigate} className="inline-flex items-center gap-2 text-xs font-medium text-[#8A1538] hover:underline">
            Discuss your requirements <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
