import { Chip } from "./chip";

export function ProjectPills({ items }: { items: string[] }) {
  return (
    <div className="mt-7 flex flex-col gap-2">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101914]/50">
        Project types
      </p>
      <div className="flex flex-wrap gap-2.5">
        {items.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </div>
    </div>
  );
}
