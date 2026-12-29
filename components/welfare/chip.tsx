import type { LucideIcon } from "lucide-react";

type ChipProps = {
  children: React.ReactNode;
  icon?: LucideIcon;
};

export function Chip({ children, icon: Icon }: ChipProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-[#101914]/12 bg-white px-4 py-2 text-sm font-medium text-[#101914]/80 transition-colors duration-300 hover:border-[#8A1538]/50 hover:text-[#8A1538]">
      {Icon && <Icon size={15} strokeWidth={1.7} className="text-[#8A1538]" aria-hidden />}
      {children}
    </span>
  );
}
