"use client";

import { useActiveSection } from "@/hooks/use-active-section";
import { welfareSections } from "@/lib/welfare-data";

import { BackToTop } from "./back-to-top";
import { ClientsSection } from "./clients-section";
import { ClosingCards } from "./closing-cards";
import { ComplianceSection } from "./compliance-section";
import { FifaSection } from "./fifa-section";
import { ForumSection } from "./forum-section";
import { GallerySection } from "./gallery-section";
import { Hero } from "./hero";
import { LredcSection } from "./lredc-section";
import { ProofStrip } from "./proof-strip";
import { SectionRail } from "./section-rail";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";
import { StandardSection } from "./standard-section";

const sectionIds = welfareSections.map((section) => section.id);

type WorkersWelfarePageProps = {
  /** Optional page or file where the LREDC letter lives once it is uploaded. */
  mediaHref?: string;
  /** Optional scan or photo of the LREDC letter. Shown instead of the drawn letter. */
  letterImage?: string;
};

export function WorkersWelfarePage({
  mediaHref,
  letterImage,
}: WorkersWelfarePageProps) {
  const activeSection = useActiveSection(sectionIds);

  return (
    <main className="bg-[#F5F2EC] text-[#101914]">
      {/* <SiteNav active={activeSection} /> */}
      <Hero />
      <ProofStrip />

      <div className="container-pigeon pt-20 md:pt-28">
        <div className="grid gap-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[230px_minmax(0,1fr)]">
          <SectionRail sections={welfareSections} active={activeSection} />
          <div className="flex min-w-0 flex-col gap-20 md:gap-28">
            <ComplianceSection />
            <LredcSection mediaHref={mediaHref} letterImage={letterImage} />
            <ClientsSection />
            <FifaSection />
            <ForumSection />
          </div>
        </div>
      </div>

      {/* <StandardSection /> */}
      {/* <ClosingCards /> */}
      <GallerySection />
      <SiteFooter />
      {/* <BackToTop /> */}
    </main>
  );
}
