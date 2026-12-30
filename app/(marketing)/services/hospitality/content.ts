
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
    title: "Hotel Housekeeping",
    description:
      "Professional housekeeping teams to maintain guest rooms, suites and shared hotel spaces to high standards.",
    icon: ClipboardList,
  },
  {
    title: "Guest Room Attendants",
    description:
      "Trained room attendants supporting room preparation, cleaning, presentation and guest comfort.",
    icon: HardHat,
  },
  {
    title: "Public Area Cleaning",
    description:
      "Cleaning and upkeep of hotel lobbies, corridors, lounges, washrooms and other shared spaces.",
    icon: Wrench,
  },
  {
    title: "Stewarding & Kitchen Support",
    description:
      "Operational support for kitchen cleanliness, dishwashing and back-of-house hospitality activities.",
    icon: ShieldCheck,
  },
  {
    title: "Laundry & Linen Services",
    description:
      "Laundry handling, linen preparation and organised support for hotel housekeeping operations.",
    icon: ClipboardCheck,
  },
  {
    title: "Front-of-House Support",
    description:
      "Hospitality support personnel to help maintain welcoming and well-organised guest environments.",
    icon: Landmark,
  },
 
];

const sectors = [
  {
    id: "hotels",
    title: "Hotels & Resorts",
    subtitle: "Guest accommodation",
    description:
      "Housekeeping and hospitality support for hotels, resorts and guest accommodation environments.",
    image: "/images/engineer.png",
    icon: Landmark,
  },
  {
    id: "serviced-apartments",
    title: "Serviced Apartments",
    subtitle: "Residential hospitality",
    description:
      "Cleaning and housekeeping support for serviced apartments and extended-stay accommodation.",
    image: "/images/metro.jpg",
    icon: Building2,
  },
  {
    id: "restaurants",
    title: "Restaurants & Dining",
    subtitle: "Food and beverage spaces",
    description:
      "Cleaning and operational support for restaurants, dining areas and hospitality back-of-house spaces.",
    image: "/images/Industries4.jpeg",
    icon: ClipboardList,
  },
  {
    id: "events",
    title: "Events & Venues",
    subtitle: "Guest-facing facilities",
    description:
      "Hospitality and cleaning support for event venues, public areas and guest-facing facilities.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400",
    icon: TrainFront,
  },
];

const benefitItems = [
  {
    title: "A complete hospitality partner",
    description:
      "Housekeeping, cleaning and operational support across different hospitality environments.",
  },
  {
    title: "Consistent service standards",
    description:
      "Coordinated teams and on-site supervision to support reliable day-to-day hospitality operations.",
  },
  {
    title: "Guest experience comes first",
    description:
      "Professional support teams helping maintain clean, welcoming and comfortable guest environments.",
  },
];

export const hospitalityContent = {
  divisionName: "Hospitality Services",

  hero: {
    title: "Hospitality Services",
    subtitle:
      "Professional hospitality teams creating better guest experiences.",
    breadcrumb: "Services",
    bgImage: "/videos/Technical.mp4",
  },

  navigationLabel: "Explore this division",

  navigation: [
    { id: "overview", label: "Overview" },
    { id: "capabilities", label: "Our services" },
    { id: "industries", label: "Where we work" },
    { id: "quality", label: "What you gain" },
  ],

  overview: {
    eyebrow: "Hospitality Services",
    title: "Exceptional service starts",
    accent: "with the right people.",
    paragraphs: [
      "Pigeon provides hospitality workforce and housekeeping support to help hotels, accommodation providers and guest-facing facilities maintain high service standards.",
      "From guest room attendants and housekeeping teams to supervisors and specialised cleaning personnel, we support the daily operations that shape guest experiences.",
    ],
    image: "/images/01.png",
    imageAlt: "Hospitality housekeeping team preparing a guest environment",
    imageCaption: "People behind better guest experiences.",
    imageLabel: "Hospitality support",
    action: "Request a Proposal",
  },

  capabilities: {
    eyebrow: "What we deliver",
    title: "Hospitality support.",
    accent: "Every detail matters.",
    description:
      "Explore our housekeeping, cleaning and hospitality support services for guest-facing and operational environments.",
    items: capabilities,
    countLabel: "Service categories",
    action: "Request this service",
  },

  industries: {
    eyebrow: "Where we work",
    title: "Supporting the places",
    accent: "people come to stay.",
    description:
      "Our hospitality services support accommodation, dining, events and guest-facing facilities.",
    items: sectors,
    countLabel: "Hospitality environments",
  },

  quality: {
    eyebrow: "What you gain",
    title: "One partner for",
    accent: "better guest experiences.",
    description:
      "Professional teams, coordinated service delivery and attention to the details that matter in hospitality.",
    items: benefitItems,
  },

  portfolio: {
    eyebrow: "Our project experience",
    title: "Hospitality support",
    accent: "across different environments.",
    description:
      "Discover the projects and industries connected to Pigeon Engineering's wider project experience.",
    image:
      "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Hospitality and commercial facility environment",
    imageCaption: "Project portfolio",
    href: "/projects",
    action: "Explore all projects",
  },

  faq: {
    title: "FAQ",
    items: [
      {
        question: "What hospitality services do you provide?",
        answer:
          "Our hospitality support includes hotel housekeeping, guest room attendants, public area cleaning, stewarding and kitchen support, laundry and linen services, front-of-house support, supervision and specialised cleaning.",
      },
      {
        question: "Do you provide housekeeping teams for hotels?",
        answer:
          "We provide housekeeping and guest room support personnel for hospitality environments. Share your staffing requirements and operational needs with our team to discuss a suitable solution.",
      },
    ],
  },

  contact: {
    eyebrow: "Start a conversation",
    title: "Looking for the right hospitality partner?",
    description:
      "Tell us about your property, service requirements and team needs, or call us on +974 4411 9532.",
    image: handshakeImage,
    action: "Request a Proposal",
    href: "/contact",
  },
};
