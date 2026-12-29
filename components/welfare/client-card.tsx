import type { LucideIcon } from "lucide-react";

type ClientCardProps = {
  name: string;
  icon: LucideIcon;
};

export function ClientCard({ name, icon: Icon }: ClientCardProps) {
  return (
    <div className="group flex items-center gap-4 rounded-lg bg-white p-5 ring-1 ring-[#101914]/[0.07] transition-all duration-500 hover:-translate-y-0.5 hover:ring-[#8A1538]/40">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8A1538]/10 text-[#8A1538] transition-colors duration-500 group-hover:bg-[#8A1538] group-hover:text-white">
        <Icon size={19} strokeWidth={1.6} aria-hidden />
      </span>
      <span className="font-display text-lg font-medium leading-tight tracking-[-0.02em]">
        {name}
      </span>
    </div>
  );
}
