"use client";

import { Building2, Hammer, Train } from "lucide-react";

import { Reveal } from "@/components/site/animated";
import { clients } from "@/lib/welfare-data";

import { ClientCard } from "./client-card";
import { ProjectPills } from "./project-pills";
import { RequirementChips } from "./requirement-chips";
import { SectionTitle } from "./section-title";

/* Icons for the three client groups, in the same order as the list. */
const clientIcons = [Train, Hammer, Building2];

export function ClientsSection() {
  return (
    <section id={clients.id} className="scroll-mt-28">
      <Reveal>
        <SectionTitle kicker={clients.nav}>{clients.title}</SectionTitle>
        <p className="mt-5 max-w-3xl text-base leading-8 text-[#101914]/70">{clients.body}</p>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {clients.clients.map((name, index) => (
            <ClientCard key={name} name={name} icon={clientIcons[index]} />
          ))}
        </div>
        <div className="mt-7 flex flex-col gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101914]/50">
            What our clients require
          </p>
          <RequirementChips items={clients.requirements} />
        </div>
        <ProjectPills items={clients.projects} />
      </Reveal>
    </section>
  );
}
