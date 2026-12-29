"use client";

import { BadgeCheck, Clock, FileText, HandCoins, Home, Stethoscope } from "lucide-react";

import { Reveal } from "@/components/site/animated";
import { compliance } from "@/lib/welfare-data";

import { ComplianceItem } from "./compliance-item";
import { InsuranceBanner } from "./insurance-banner";
import { SectionTitle } from "./section-title";

/* Icons for the six legal commitments, in the same order as the copy. */
const complianceIcons = [BadgeCheck, FileText, HandCoins, Home, Stethoscope, Clock];

export function ComplianceSection() {
  return (
    <section id={compliance.id} className="scroll-mt-28">
      <Reveal>
        <SectionTitle kicker={compliance.nav}>{compliance.title}</SectionTitle>
        <p className="mt-5 max-w-3xl text-base leading-8 text-[#101914]/70">{compliance.intro}</p>
      </Reveal>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {compliance.items.map((item, index) => (
          <li key={item}>
            <Reveal delay={index * 0.05} y={20} className="h-full">
              <ComplianceItem text={item} icon={complianceIcons[index]} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={0.1}>
        <InsuranceBanner text={compliance.insurance} />
      </Reveal>
    </section>
  );
}
