"use client";

import type { KeyboardEvent } from "react";

import type { ForumTab as ForumTabData } from "@/lib/welfare-data";

import { ForumPanel } from "./forum-panel";
import { ForumTab } from "./forum-tab";

type ForumTabsProps = {
  tabs: ForumTabData[];
  active: number;
  onSelect: (index: number) => void;
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
};

export function ForumTabs({ tabs, active, onSelect, onKeyDown }: ForumTabsProps) {
  return (
    <div className="mt-7 rounded-[24px] bg-white p-3 ring-1 ring-[#101914]/[0.07] sm:p-4">
      <div
        role="tablist"
        aria-label="How the forum works"
        onKeyDown={onKeyDown}
        className="grid gap-1.5 rounded-[16px] bg-[#F5F2EC] p-1.5 sm:grid-cols-3"
      >
        {tabs.map((tab, index) => (
          <ForumTab
            key={tab.key}
            tab={tab}
            index={index}
            active={active === index}
            onSelect={onSelect}
          />
        ))}
      </div>

      <ForumPanel index={active} text={tabs[active].text} />
    </div>
  );
}
