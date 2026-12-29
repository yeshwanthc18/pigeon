import type { LucideIcon } from "lucide-react";

type FifaPointCardProps = {
  text: string;
  icon: LucideIcon;
};

export function FifaPointCard({ text, icon: Icon }: FifaPointCardProps) {
  return (
    <div className="group flex items-start gap-4 rounded-lg bg-white p-5 ring-1 ring-[#101914]/[0.07] transition-all duration-500 hover:-translate-y-0.5 hover:ring-[#8A1538]/40">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8A1538]/10 text-[#8A1538]">
        <Icon size={18} strokeWidth={1.6} aria-hidden />
      </span>
      <span className="text-sm leading-7 text-[#101914]/75">{text}</span>
    </div>
  );
}
