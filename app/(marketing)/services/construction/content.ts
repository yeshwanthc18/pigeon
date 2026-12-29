// Edit the page copy, image paths and service items here.
import { Wind, Zap, Droplets, Flame, Settings, ShieldCheck, Factory, TrainFront, Building2, Hotel } from "lucide-react";
import { handshakeImage } from "@/lib/site-data";

const capabilities = [
  {
    title: "HVAC Systems",
    description:
      "Mechanical ventilation, air-conditioning and climate-control systems for building environments.",
    icon: Wind,
  },
  {
    title: "Electrical Installations",
    description:
      "Electrical infrastructure, power distribution and building electrical installations.",
    icon: Zap,
  },
  {
    title: "Plumbing & Drainage",
    description:
      "Water supply, drainage and plumbing installations for building operations.",
    icon: Droplets,
  },
  {
    title: "Fire Protection",
    description:
      "Fire protection and safety systems designed around project requirements.",
    icon: Flame,
  },
  {
    title: "Low Current Systems",
    description:
      "Integrated low-current systems supporting building functionality and operations.",
    icon: Settings,
  },
  {
    title: "Testing & Commissioning",
    description:
      "System testing, inspection and commissioning as part of technical project delivery.",
    icon: ShieldCheck,
  },
];

const sectors = [
  {
    id: "industrial",
    title: "Energy & Industrial",
    subtitle: "Industrial environments",
    description:
      "Engineering support for oil and gas, petrochemical, power and other industrial project environments.",
    image: "/images/engineer.png",
    icon: Factory,
  },
  {
    id: "infrastructure",
    title: "Infrastructure & Transport",
    subtitle: "Large-scale infrastructure",
    description:
      "Technical solutions for transport networks, metro facilities, airports and major infrastructure developments.",
    image: "/images/metro.jpg",
    icon: TrainFront,
  },
  {
    id: "commercial",
    title: "Commercial Developments",
    subtitle: "Commercial buildings",
    description:
      "Building systems and engineering services for offices, retail spaces, malls and mixed-use developments.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400",
    icon: Building2,
  },
  {
    id: "hospitality",
    title: "Hospitality & Residential",
    subtitle: "People-focused spaces",
    description:
      "MEP solutions for hotels, residential developments, hospitals and community facilities.",
    image: "/images/Industries4.jpeg",
    icon: Hotel,
  },
];

const complianceItems = [
  {
    title: "Health, Safety & Environment",
    description:
      "Safety-conscious planning and working practices across engineering and construction environments.",
  },
  {
    title: "Quality Management",
    description:
      "Quality-focused execution and coordination throughout project activities.",
  },
  {
    title: "Technical Standards",
    description:
      "Technical requirements and applicable project specifications guide the delivery process.",
  },
];

export const constructionContent = {
  divisionName: "Construction Works",
  hero: {
    title: "Construction Works",
    subtitle: "Integrated engineering and construction solutions for the buildings, infrastructure and industries shaping Qatar.",
    breadcrumb: "Services",
    bgImage: "/videos/construction.mp4",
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
    title: "Engineering the spaces",
    accent: "we live in.",
    paragraphs: [
      "Pigeon Engineering provides mechanical, electrical and plumbing solutions for residential, commercial and industrial projects. The division supports the installation and integration of essential building systems.",
      "Its service scope includes HVAC, electrical, plumbing and drainage, fire protection and low-current systems, together with testing and commissioning. These capabilities support the technical requirements of diverse project environments.",
    ],
    image: "/images/01.png",
    imageAlt: "Engineering professional reviewing technical drawings",
    imageCaption: "Integrated systems. Coordinated expertise.",
    imageLabel: "Engineering & delivery",
    action: "Discuss your project",
  },
  capabilities: {
    eyebrow: "What we deliver",
    title: "Technical expertise.",
    accent: "Working as one.",
    description: "Explore the engineering disciplines that come together to support each project.",
    items: capabilities,
    countLabel: "Technical capabilities",
    action: "Enquire about this service",
  },
  industries: {
    eyebrow: "Sector fit",
    title: "Across industries.",
    accent: "Built around needs.",
    description: "Explore the different environments where our engineering capabilities can support project requirements.",
    items: sectors,
    countLabel: "Industry environments",
  },
  quality: {
    eyebrow: "Responsible delivery",
    title: "Quality, safety",
    accent: "and responsibility.",
    description: "Our approach to engineering delivery considers the importance of safety, quality and applicable technical requirements.",
    items: complianceItems,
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
  contact: {
    eyebrow: "Start a conversation",
    title: "Have an engineering requirement?",
    description: "Share your MEP or construction requirements with our team and start a conversation about your project.",
    image: handshakeImage,
    action: "Request Construction Works Services",
    href: "/contact",
  },
};
