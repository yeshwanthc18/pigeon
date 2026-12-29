"use client";

import { BadgeCheck, Coins, Plane, UserCheck } from "lucide-react";

import { Reveal } from "@/components/site/animated";
import { fifa } from "@/lib/welfare-data";

import { Chip } from "./chip";
import { FifaMilestones } from "./fifa-milestones";
import { FifaPointCard } from "./fifa-point-card";
import { RecognitionBanner } from "./recognition-banner";
import { RisingBars } from "./rising-bars";
import { SectionTitle } from "./section-title";

/* Icons for the four FIFA points, in the same order as the copy. */
const pointIcons = [BadgeCheck, Coins, Plane, UserCheck];

export function FifaSection() {
  return (
    <section id={fifa.id} className="scroll-mt-28">
      <Reveal>
        <SectionTitle kicker={fifa.nav}>{fifa.title}</SectionTitle>
        <p className="mt-5 max-w-3xl text-base leading-8 text-[#101914]/70">{fifa.body}</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {fifa.stadiums.map((stadium) => (
            <Chip key={stadium}>{stadium}</Chip>
          ))}
        </div>
      </Reveal>

      <div className="mt-8 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal y={28}>
          <RisingBars />
        </Reveal>

        <ul className="grid gap-3">
          {fifa.points.map((point, index) => (
            <li key={point}>
              <Reveal delay={index * 0.06} y={20}>
                <FifaPointCard text={point} icon={pointIcons[index]} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Reveal delay={0.05}>
        <RecognitionBanner text={fifa.recognition} />
      </Reveal>

      <FifaMilestones />
    </section>
  );
}
