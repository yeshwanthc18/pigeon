// Edit the page copy, image paths and service items here.
import { HardHat, ClipboardList, Wrench, ShieldCheck, ClipboardCheck, Factory, TrainFront, Landmark, Building2 } from "lucide-react";
import { handshakeImage } from "@/lib/site-data";

const capabilities = [
  {
    title: "Engineers & Technicians",
    description:
      "Qualified civil and MEP engineers and technicians, including senior engineering staff.",
    icon: HardHat,
  },
  {
    title: "Supervisors & Foremen",
    description:
      "Site leadership to direct teams and coordinate day-to-day civil and MEP activities.",
    icon: ClipboardList,
  },
  {
    title: "Site Trades & Helpers",
    description:
      "Trades and support personnel for work across construction activities.",
    icon: Wrench,
  },
  {
    title: "HSE Officers",
    description:
      "Health, safety and environment personnel to support safe working on site.",
    icon: ShieldCheck,
  },
  {
    title: "QA/QC Inspectors",
    description:
      "Quality assurance and quality control personnel for inspections and project checks.",
    icon: ClipboardCheck,
  },
];

const sectors = [
  {
    id: "industrial",
    title: "Oil, Gas & Power",
    subtitle: "Energy and industrial",
    description:
      "Technical teams with experience in oil and gas, industrial facilities and power plants.",
    image: "/images/engineer.png",
    icon: Factory,
  },
  {
    id: "infrastructure",
    title: "Infrastructure & Transport",
    subtitle: "Networks and civil works",
    description:
      "Experience across the Doha Metro, airport, bridges, roads and infrastructure projects.",
    image: "/images/metro.jpg",
    icon: TrainFront,
  },
  {
    id: "public",
    title: "Stadiums & Healthcare",
    subtitle: "Public facilities",
    description:
      "Project experience in stadiums and hospitals.",
    image: "/images/Industries4.jpeg",
    icon: Landmark,
  },
  {
    id: "buildings",
    title: "Buildings & Communities",
    subtitle: "Commercial, hotel and residential",
    description:
      "Experience in high-rise buildings, malls, luxury hotels and residences, and housing communities.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400",
    icon: Building2,
  },
];

const benefitItems = [
  {
    title: "Every discipline, one partner",
    description:
      "Senior staff and site trades across all construction activities.",
  },
  {
    title: "A dedicated project manager",
    description:
      "At no additional cost, coordinating with your representatives and resolving issues before they escalate.",
  },
  {
    title: "Proven at scale",
    description:
      "Long-term contracts with more than 1,000 employees at a single project location.",
  },
];

export const technicalWorkforceContent = {
  divisionName: "Technical Workforce Solutions",
  hero: {
    title: "Technical Workforce Solutions",
    subtitle: "Qualified civil and MEP teams, from one partner.",
    breadcrumb: "Services",
    bgImage: "/videos/Technical.mp4",
  },
  navigationLabel: "Explore this division",
  navigation: [
    { id: "overview", label: "Overview" },
    { id: "capabilities", label: "Roles" },
    { id: "industries", label: "Project experience" },
    { id: "quality", label: "What you gain" },
  ],
  overview: {
    eyebrow: "02 · Technical teams",
    title: "Qualified civil and MEP teams,",
    accent: "from one partner.",
    paragraphs: [
      "From senior engineers to site trades, Pigeon deploys qualified, certified technical teams for civil and MEP works.",
      "Our people bring experience from some of Qatar's most demanding projects, with the discipline and safety awareness those projects require.",
    ],
    image: "/images/01.png",
    imageAlt: "Engineer and technician reviewing plans on site",
    imageCaption: "Senior engineers to site trades.",
    imageLabel: "Technical teams",
    action: "Request a Proposal",
  },
  capabilities: {
    eyebrow: "Roles we deploy",
    title: "Every discipline.",
    accent: "One partner.",
    description: "Build your project team from engineering, supervisory, trade, safety and quality roles.",
    items: capabilities,
    countLabel: "Role categories",
    action: "Request this role",
  },
  industries: {
    eyebrow: "Project experience",
    title: "Experience from",
    accent: "demanding projects.",
    description: "Our people bring experience from industrial, infrastructure, public and building projects.",
    items: sectors,
    countLabel: "Project environments",
  },
  quality: {
    eyebrow: "What you gain",
    title: "One partner for",
    accent: "the whole technical team.",
    description: "Coordinated deployment, a single point of contact and experience at scale.",
    items: benefitItems,
  },
  portfolio: {
    eyebrow: "Featured project experience",
    title: "Experience shaped",
    accent: "by real projects.",
    description: "Discover the projects and industries connected to Pigeon Engineering's wider project experience.",
    image: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Large-scale construction project environment",
    imageCaption: "Project portfolio",
    href: "/projects",
    action: "Explore all projects",
  },
  faq: {
    title: "FAQ",
    items: [
      {
        question: "Do you provide manpower services in Qatar?",
        answer:
          "Yes. Through Technical Workforce Solutions, we deploy qualified civil and MEP teams, from senior engineers to site trades, including long-term contracts with more than 1,000 employees at a single project location. For office and site professionals, see Staffing Solutions.",
      },
    ],
  },
  contact: {
    eyebrow: "Start a conversation",
    title: "Planning the team for your next project?",
    description: "Share the roles, numbers and project duration you need, or call us on +974 4411 9532.",
    image: handshakeImage,
    action: "Request a Proposal",
    href: "/contact",
  },
};