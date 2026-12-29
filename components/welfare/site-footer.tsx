import { band, hero, welfareSections } from "@/lib/welfare-data";

const footerLinks = [...welfareSections, { id: "gallery", nav: "Gallery" }];
const heroTitle = hero.title.replace("\n", " ");

export function SiteFooter() {
  return (
    <footer className="bg-[#101914] text-[#F5F2EC]">
      <div className="container-pigeon flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5A9BC]">
            <span aria-hidden className="h-2 w-2 rounded-full bg-[#8A1538]" />
            {band.eyebrow}
          </p>
          <p className="mt-4 max-w-md font-display text-2xl font-medium leading-tight tracking-[-0.03em] sm:text-3xl">
            {heroTitle}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-[#F5F2EC]/60">{hero.subhead}</p>
        </div>

        <nav aria-label="Page sections" className="flex max-w-md flex-wrap gap-x-6 gap-y-2.5 text-sm">
          {footerLinks.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-[#F5F2EC]/65 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A9BC]"
            >
              {section.nav}
            </a>
          ))}
        </nav>
      </div>

  
    </footer>
  );
}
