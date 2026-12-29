import { Reveal } from "@/components/site/animated";
import { fifa } from "@/lib/welfare-data";

import { MilestoneItem } from "./milestone-item";

export function FifaMilestones() {
  return (
    <>
      <Reveal delay={0.05}>
        <h3 className="mt-12 font-display text-2xl font-medium tracking-[-0.03em]">
          {fifa.milestonesTitle}
        </h3>
      </Reveal>

      <Reveal delay={0.08} y={18}>
        <ul className="mt-5 grid gap-3 rounded-[24px] bg-white p-5 ring-1 ring-[#101914]/[0.07] sm:grid-cols-2 sm:p-7">
          {fifa.milestones.map((milestone) => (
            <MilestoneItem key={milestone} text={milestone} />
          ))}
        </ul>
      </Reveal>
    </>
  );
}
