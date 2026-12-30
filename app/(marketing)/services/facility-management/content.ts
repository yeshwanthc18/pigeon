
import {
  HardHat,
  ClipboardList,
  Wrench,
  ShieldCheck,
  ClipboardCheck,
  Factory,
  TrainFront,
  Landmark,
  Building2,
} from "lucide-react";
import { handshakeImage } from "@/lib/site-data";

const capabilities = [
  {
    title: "General Cleaning",
    description:
      "Daily cleaning and housekeeping services to maintain clean, hygienic and welcoming environments.",
    icon: ClipboardList,
  },
  {
    title: "Deep Cleaning & Sanitisation",
    description:
      "Detailed cleaning and sanitisation programmes for high-use spaces and demanding environments.",
    icon: ShieldCheck,
  },
  {
    title: "Facade & Glass Cleaning",
    description:
      "Professional external cleaning solutions to maintain building facades, glazing and visible surfaces.",
    icon: Building2,
  },
  {
    title: "Floor & Surface Care",
    description:
      "Specialised floor cleaning, maintenance and surface care for commercial and public facilities.",
    icon: Wrench,
  },
  {
    title: "Carpet & Upholstery Care",
    description:
      "Cleaning and maintenance of carpets, furniture and upholstered surfaces across facilities.",
    icon: ClipboardCheck,
  },
  {
    title: "Post-Construction Cleaning",
    description:
      "Cleaning and preparation of newly constructed or renovated spaces before handover and occupancy.",
    icon: HardHat,
  },
 
];

const sectors = [
  {
    id: "commercial",
    title: "Commercial Buildings",
    subtitle: "Workplaces and business spaces",
    description:
      "Facility cleaning and housekeeping support for offices, commercial buildings and business environments.",
    image: "/images/engineer.png",
    icon: Building2,
  },
  {
    id: "hospitality",
    title: "Hotels & Hospitality",
    subtitle: "Guest-facing environments",
    description:
      "Cleaning and housekeeping support to maintain welcoming and well-presented hospitality spaces.",
    image: "/images/metro.jpg",
    icon: Landmark,
  },
  {
    id: "transport",
    title: "Transport & Public Facilities",
    subtitle: "High-traffic environments",
    description:
      "Cleaning and facility support for transport infrastructure and public-use environments.",
    image: "/images/Industries4.jpeg",
    icon: TrainFront,
  },
  {
    id: "residential",
    title: "Residential Communities",
    subtitle: "Living and accommodation",
    description:
      "Cleaning and housekeeping services for residential buildings, accommodation and shared community spaces.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400",
    icon: Factory,
  },
];

const benefitItems = [
  {
    title: "A complete facility partner",
    description:
      "Cleaning and housekeeping support across different facility types and operational environments.",
  },
  {
    title: "Coordinated service delivery",
    description:
      "A dedicated point of contact to coordinate service requirements and day-to-day operations.",
  },
  {
    title: "Reliable workforce",
    description:
      "Organised teams and structured service delivery to support consistently maintained facilities.",
  },
];

export const facilityManagementContent = {
  divisionName: "Facility Management",

  hero: {
    title: "Facility Management",
    subtitle:
      "Professional cleaning and housekeeping services for better-managed spaces.",
    breadcrumb: "Services",
    bgImage: "/videos/Technical.mp4",
  },

  navigationLabel: "Explore this division",

  navigation: [
    { id: "overview", label: "Overview" },
    { id: "capabilities", label: "Our services" },
    { id: "industries", label: "Environments" },
    { id: "quality", label: "What you gain" },
  ],

  overview: {
    eyebrow: "Facility Management",
    title: "Well-maintained spaces,",
    accent: "better experiences.",
    paragraphs: [
      "Pigeon provides professional cleaning and housekeeping solutions to support clean, hygienic and well-maintained facilities.",
      "From everyday cleaning to specialised facility care, our teams help maintain environments that support people, businesses and daily operations.",
    ],
    image: "/images/01.png",
    imageAlt: "Professional facility management and cleaning team",
    imageCaption: "Professional care for every space.",
    imageLabel: "Facility management services",
    action: "Request a Proposal",
  },

  capabilities: {
    eyebrow: "What we deliver",
    title: "Complete facility care.",
    accent: "One partner.",
    description:
      "From routine cleaning to specialised maintenance and housekeeping, explore our facility management services.",
    items: capabilities,
    countLabel: "Service categories",
    action: "Request this service",
  },

  industries: {
    eyebrow: "Where we work",
    title: "Supporting spaces",
    accent: "that bring people together.",
    description:
      "Our facility management services support a range of commercial, hospitality, transport and residential environments.",
    items: sectors,
    countLabel: "Facility environments",
  },

  quality: {
    eyebrow: "What you gain",
    title: "One partner for",
    accent: "better-managed facilities.",
    description:
      "A coordinated approach to cleaning, housekeeping and maintaining the environments people use every day.",
    items: benefitItems,
  },

  portfolio: {
    eyebrow: "Our project experience",
    title: "Facility care across",
    accent: "different environments.",
    description:
      "Discover the projects and industries connected to Pigeon Engineering's wider project experience.",
    image:
      "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Large-scale commercial facility environment",
    imageCaption: "Project portfolio",
    href: "/projects",
    action: "Explore all projects",
  },

  faq: {
    title: "FAQ",
    items: [
      {
        question: "What facility management services do you provide?",
        answer:
          "Our services include general cleaning, deep cleaning and sanitisation, facade and glass cleaning, floor and surface care, carpet and upholstery care, post-construction cleaning, groundskeeping and hospitality housekeeping support.",
      },
    ],
  },

  contact: {
    eyebrow: "Start a conversation",
    title: "Looking for a facility management partner?",
    description:
      "Tell us about your facility, service requirements and operational needs, or call us on +974 4411 9532.",
    image: handshakeImage,
    action: "Request a Proposal",
    href: "/contact",
  },
};
