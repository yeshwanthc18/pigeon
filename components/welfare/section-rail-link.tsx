export type RailSection = { id: string; nav: string };

type SectionRailLinkProps = {
  section: RailSection;
  active: boolean;
};

export function SectionRailLink({ section, active }: SectionRailLinkProps) {
  return (
    <li>
      <a
        href={`#${section.id}`}
        aria-current={active ? "true" : undefined}
        style={{
          backgroundImage: `url('/images/rail-bg.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className={`block text-sm transition-all duration-300 m-10 px-4 py-3 rounded-lg ${
          active
            ? "translate-x-1 font-semibold text-[#8A1538]"
            : "text-[#101914]/55 hover:text-[#101914]"
        }`}
      >
        {section.nav}
      </a>
    </li>
  );
}