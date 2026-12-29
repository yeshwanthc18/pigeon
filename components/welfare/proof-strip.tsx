import { Reveal } from "@/components/site/animated";
import { proofTiles } from "@/lib/welfare-data";

import { ProofTile } from "./proof-tile";

export function ProofStrip() {
  return (
    <div className="container-pigeon relative z-20 -mt-14 sm:-mt-16">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {proofTiles.map((tile, index) => (
          <Reveal key={tile.label} delay={index * 0.07} y={24} className="h-full">
            <ProofTile tile={tile} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
