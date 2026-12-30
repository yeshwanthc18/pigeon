"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/site/animated";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteLink } from "@/components/site/site-button";

import {
  heroImage,
  workerImage,
  services,
  sectors,
  stats,
} from "@/lib/site-data";

import Hero from "@/components/home/HeroNew";
import StatsSection from "@/components/home/StatsSection";
import AboutIntro from "@/components/home/AboutIntro";
import DifferenceSection from "@/components/home/DifferenceSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ServicesSection from "@/components/home/ServicesSection";
import FAQs from "@/components/home/FAQs";
import IndustriesServe from "@/components/home/IndustriesServe";
import { CertificationsSection } from "./about/Certifications";
import FinalCTA from "@/components/home/CTA";
import FeaturedProjects from "@/components/home/Projects";
import LatestNews from "@/components/home/LatestNews";
import WhyPigeon from "@/components/home/WhyPigeon";
import ClientsSection from "@/components/home/Clients";
import PigeonOrbit from "@/components/home/PigeonOrbit";
import WorkersWelfareSection from "@/components/home/WorkersWelfareSection";

export default function Home() {
  return (
    <main id="top">
      <Hero heroImage={heroImage} />
      <AboutIntro
        eyebrow="Who we are"
        title="A trusted partner for the work behind Qatar's growth."
        description="Pigeon Engineering Projects, Trading & General Services has grown from a modest beginning in 2004 into a well-known group of companies supporting Qatar's construction and service industries."
        secondaryText="From commercial and residential construction to technical manpower, facilities management and security, we bring qualified people and dependable delivery to every brief."
      />
      <StatsSection stats={stats} />
      <PigeonOrbit
        videoSrc="/videos/Pigeon-orbit.mp4"
        videoBlendMode="key"
        showTracks={true}
      />
      {/* <PigeonOrbitSection /> */}
      <WorkersWelfareSection />
      <ServicesSection />
      <DifferenceSection />
      <ClientsSection />
      <WhyPigeon />
      {/* <CertificationsSection /> */}
      <FeaturedProjects />
      <TestimonialsSection workerImage={workerImage} />
      <FAQs />
      <LatestNews />
      <FinalCTA />
    </main>
  );
}
