"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";

import { Reveal } from "@/components/site/animated";
import { forum } from "@/lib/welfare-data";

import { ForumTabs } from "./forum-tabs";
import { ForumVisitorsPanel } from "./forum-visitors-panel";
import { SectionTitle } from "./section-title";

export function ForumSection() {
  const [activeTab, setActiveTab] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = forum.tabs.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") nextIndex = (activeTab + 1) % count;
    else if (event.key === "ArrowLeft") nextIndex = (activeTab - 1 + count) % count;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = count - 1;

    if (nextIndex === null) return;

    event.preventDefault();
    setActiveTab(nextIndex);
    event.currentTarget
      .querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [nextIndex]?.focus();
  };

  return (
    <section id={forum.id} className="scroll-mt-28">
      <Reveal>
        <SectionTitle kicker={forum.nav}>{forum.title}</SectionTitle>
      </Reveal>

      <Reveal delay={0.06}>
        <ForumTabs
          tabs={forum.tabs}
          active={activeTab}
          onSelect={setActiveTab}
          onKeyDown={onKeyDown}
        />
      </Reveal>

      <Reveal delay={0.08}>
        <ForumVisitorsPanel
          visitors={forum.visitors}
          years={forum.visitYears}
          text={forum.visit}
        />
      </Reveal>
    </section>
  );
}
