import { ArrowUpRight } from "lucide-react";

import type { ClosingCard as ClosingCardData } from "@/lib/welfare-data";

type ClosingCardProps = {
  card: ClosingCardData;
  dark?: boolean;
};

export function ClosingCard({ card, dark = false }: ClosingCardProps) {
  return (
    <a
      href={card.href}
      className={`group relative flex h-full min-h-[190px] flex-col justify-between overflow-hidden rounded-[26px] p-7 shadow-[0_40px_70px_-44px_rgba(16,25,20,0.7)] transition-transform duration-500 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538] sm:p-9 ${
        dark ? "bg-[#101914] text-[#F5F2EC]" : "bg-white text-[#101914]"
      }`}
    >
      <span className={`text-sm font-medium ${dark ? "text-[#E5A9BC]" : "text-[#8A1538]"}`}>
        {card.label}
      </span>
      <span className="flex items-end justify-between gap-6">
        <span className="max-w-xs font-display text-2xl font-medium leading-tight tracking-[-0.03em] sm:text-3xl">
          {card.text}
        </span>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#8A1538] text-white transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight size={20} aria-hidden />
        </span>
      </span>
    </a>
  );
}
