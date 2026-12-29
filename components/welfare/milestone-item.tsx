import { Check } from "lucide-react";

export function MilestoneItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 border-t border-[#101914]/10 pt-3 first:border-t-0 first:pt-0 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(2)]:pt-0">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8A1538]/10 text-[#8A1538]">
        <Check size={14} strokeWidth={2} aria-hidden />
      </span>
      <span className="text-sm leading-7 text-[#101914]/75">{text}</span>
    </li>
  );
}
