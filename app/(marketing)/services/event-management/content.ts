// Edit the page copy, image paths and service items here.
// DRAFT: confirm the service scope with Pigeon Engineering before publishing.
import { ClipboardList, Users, ConciergeBell, ShieldCheck, Sparkles, Building2, Briefcase, Trophy, Music, Hotel } from "lucide-react";
import { handshakeImage } from "@/lib/site-data";

const capabilities = [
  {
    title: "Event Planning & Coordination",
    description:
      "Planning of schedules, resources and on-site activities around the requirements of each event.",
    icon: ClipboardList,
  },
  {
    title: "Event Staffing",
    description:
      "Temporary personnel for reception, administration, service and general support roles.",
    icon: Users,
  },
  {
    title: "Hospitality & Guest Services",
    description:
      "Hospitality personnel, including chefs, waiting staff, cashiers and receptionists.",
    icon: ConciergeBell,
  },
  {
    title: "Event Security & Crowd Management",
    description:
      "Access control, crowd management and event monitoring through Pigeon Security Services.",
    icon: ShieldCheck,
  },
  {
    title: "Event Cleaning",
    description:
      "General and deep cleaning, including floor and carpet care, to keep event spaces presentable.",
    icon: Sparkles,
  },
  {
    title: "Venue & Facility Support",
    description:
      "Facility management support for venues and the spaces that serve them.",
    icon: Building2,
  },
];

const sectors = [
  {
    id: "corporate",
    title: "Corporate Events",
    subtitle: "Business occasions",
    description:
      "Event support for conferences, seminars, company functions and product launches.",
    image: "/images/events/corporate.jpg",
    icon: Briefcase,
  },
  {
    id: "sports",
    title: "Sports & Community",
    subtitle: "Tournaments and gatherings",
    description:
      "Support for tournaments, National Sport Day activities and community gatherings.",
    image: "/images/events/sports.jpg",
    icon: Trophy,
  },
  {
    id: "entertainment",
    title: "Concerts & Entertainment",
    subtitle: "Live audiences",
    description:
      "Staffing, security and cleaning support for concerts, shows and public entertainment.",
    image: "/images/events/entertainment.jpg",
    icon: Music,
  },
  {
    id: "hospitality",
    title: "Hospitality & Private Functions",
    subtitle: "Guest-focused occasions",
    description:
      "Guest service and venue support for hotel functions, receptions and private celebrations.",
    image: "/images/events/hospitality.jpg",
    icon: Hotel,
  },
];

const complianceItems = [
  {
    title: "Health, Safety & Environment",
    description:
      "Safety-conscious planning for guests, personnel and venues before, during and after each event.",
  },
  {
    title: "Service Quality",
    description:
      "Clear coordination and attention to detail across guest-facing and behind-the-scenes activities.",
  },
  {
    title: "Workers' Welfare",
    description:
      "Respect for the welfare of the people who deliver each service.",
  },
];

export const eventManagementContent = {
  divisionName: "Event Management",
  hero: {
    title: "Event Management",
    subtitle: "Coordinated people and services for corporate, sporting and community events across Qatar.",
    breadcrumb: "Services",
    bgImage: "/videos/Technical.mp4",
  },
  navigationLabel: "Explore this division",
  navigation: [
    { id: "overview", label: "Overview" },
    { id: "capabilities", label: "Capabilities" },
    { id: "industries", label: "Industries" },
    { id: "quality", label: "Quality & safety" },
  ],
  overview: {
    eyebrow: "The division",
    title: "Bringing every event",
    accent: "together.",
    paragraphs: [
      "Pigeon Engineering supports events in Qatar with coordinated staffing, hospitality, security and cleaning services, shaped around the venue, audience and schedule.",
      "Our service scope draws on HR staffing, hospitality and facility management, and Pigeon Security Services, giving organisers a connected team from preparation through to post-event cleaning.",
    ],
    image: "/images/events/overview.jpg",
    imageAlt: "Event team preparing a venue before guests arrive",
    imageCaption: "Prepared venues. Coordinated teams.",
    imageLabel: "Planning & delivery",
    action: "Discuss your event",
  },
  capabilities: {
    eyebrow: "What we deliver",
    title: "Event support.",
    accent: "Working as one.",
    description: "Explore the services that come together to support each event.",
    items: capabilities,
    countLabel: "Event services",
    action: "Enquire about this service",
  },
  industries: {
    eyebrow: "Event fit",
    title: "Across occasions.",
    accent: "Built around needs.",
    description: "Explore the different types of events our services can support.",
    items: sectors,
    countLabel: "Event environments",
  },
  quality: {
    eyebrow: "Responsible delivery",
    title: "Quality, safety",
    accent: "and responsibility.",
    description: "Our approach to event delivery considers safety, service quality and the welfare of our people.",
    items: complianceItems,
  },
  portfolio: {
    eyebrow: "Company experience",
    title: "Built on experience",
    accent: "in Qatar.",
    description: "Discover the projects and industries connected to Pigeon Engineering's wider experience.",
    image: "/images/events/portfolio.jpg",
    imageAlt: "Guests gathered at a large event venue",
    imageCaption: "Project portfolio",
    href: "/projects",
    action: "Explore all projects",
  },
  contact: {
    eyebrow: "Start a conversation",
    title: "Planning an event?",
    description: "Share your date, venue, expected attendance and service requirements with our team.",
    image: handshakeImage,
    action: "Request Event Management Services",
    href: "/contact",
  },
};