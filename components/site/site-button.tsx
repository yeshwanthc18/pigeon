import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

type SiteLinkProps = {
  href: string;
  children: React.ReactNode;
  tone?: "primary" | "outline";
  icon?: "arrow" | "external";
  className?: string;
};

const toneStyles: Record<NonNullable<SiteLinkProps["tone"]>, string> = {
  primary: "bg-[#8A1538] text-white hover:bg-[#A51943]",
  outline:
    "border border-[#F5F2EC]/35 text-[#F5F2EC] hover:border-[#F5F2EC] hover:bg-[#F5F2EC] hover:text-[#101914]",
};

export function SiteLink({
  href,
  children,
  tone = "primary",
  icon,
  className,
}: SiteLinkProps) {
  const Icon = icon === "external" ? ArrowUpRight : icon === "arrow" ? ArrowRight : null;

  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current",
        toneStyles[tone],
        className,
      )}
    >
      {children}
      {Icon && (
        <Icon
          size={16}
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}
