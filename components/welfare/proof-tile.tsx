import { AnimatedCounter } from "@/components/site/animated";
import type { ProofTile as ProofTileData } from "@/lib/welfare-data";

export function ProofTile({ tile }: { tile: ProofTileData }) {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-lg bg-white p-5 shadow-[0_30px_60px_-40px_rgba(16,25,20,0.55)] ring-1 ring-[#101914]/[0.06] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_70px_-36px_rgba(138,21,56,0.4)] sm:p-7">
      <span
        aria-hidden
        className="absolute inset-x-5 top-0 h-[3px] origin-left scale-x-0 rounded-b-full bg-[#8A1538] transition-transform duration-500 group-hover:scale-x-100"
      />
      <p className="font-display text-4xl font-medium leading-none tracking-[-0.05em] text-[#8A1538] sm:text-5xl">
        {tile.number !== undefined ? (
          <AnimatedCounter value={tile.number} suffix={tile.suffix} />
        ) : (
          tile.value
        )}
      </p>
      <p className="mt-4 text-xs leading-6 text-[#101914]/65 sm:text-sm">{tile.label}</p>
    </div>
  );
}
