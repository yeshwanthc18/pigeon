import { Building2 } from "lucide-react";

const lineWidths = [100, 92, 96, 70, 88, 55];

export function DrawnLetter() {
  return (
    <div className="-rotate-2 rounded-md bg-white p-7 shadow-[0_40px_80px_-40px_rgba(16,25,20,0.55)] ring-1 ring-[#101914]/[0.06] transition-transform duration-700 group-hover:rotate-0 sm:p-9">
      <div className="flex items-start justify-between gap-4">
        <Building2 size={26} strokeWidth={1.4} className="text-[#101914]/40" aria-hidden />
        <span className="rounded-full border border-[#8A1538]/40 px-3 py-1 text-[11px] font-semibold text-[#8A1538]">
          February 2015
        </span>
      </div>
      <p className="mt-8 font-display text-2xl font-medium leading-tight tracking-[-0.03em]">
        Letter of Appreciation
      </p>
      <p className="mt-2 text-sm text-[#101914]/60">
        Lusail Real Estate Development Company (LREDC)
      </p>
      <div aria-hidden className="mt-7 flex flex-col gap-2.5">
        {lineWidths.map((width, index) => (
          <span
            key={index}
            className="block h-1.5 rounded-full bg-[#101914]/[0.07]"
            style={{ width: `${width}%` }}
          />
        ))}
      </div>
      <p className="mt-8 text-xs leading-5 text-[#101914]/55">
        Workers&apos; accommodation, Lusail Development CP5B
      </p>
    </div>
  );
}
