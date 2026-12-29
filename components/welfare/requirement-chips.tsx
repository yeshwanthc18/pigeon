import { Bus, HeartPulse, Home, UserCheck, Utensils } from "lucide-react";

import { Chip } from "./chip";

const requirementIcons = [Home, Utensils, Bus, HeartPulse, UserCheck];

export function RequirementChips({ items }: { items: string[] }) {
  return (
    <div className="mt-7 flex flex-wrap gap-2.5">
      {items.map((item, index) => (
        <Chip key={item} icon={requirementIcons[index]}>
          {item}
        </Chip>
      ))}
    </div>
  );
}
