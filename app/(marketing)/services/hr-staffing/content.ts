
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
    title: "Engineering Professionals",
    description:
      "Qualified architects, project engineers, planning engineers, civil, mechanical and electrical engineers.",
    icon: HardHat,
  },
  {
    title: "Construction & Site Staff",
    description:
      "Experienced construction support personnel for project locations, including HSE officers, surveyors and QA/QC professionals.",
    icon: Wrench,
  },
  {
    title: "Office & Administration",
    description:
      "Receptionists, executive secretaries, administrative assistants and other office support professionals.",
    icon: ClipboardList,
  },
  {
    title: "Finance & HR Professionals",
    description:
      "Accountants, bookkeepers, HR managers and professionals supporting business operations.",
    icon: ClipboardCheck,
  },
  {
    title: "Hospitality Professionals",
    description:
      "Chefs, waiters, waitresses and other hospitality personnel for service-oriented businesses.",
    icon: Landmark,
  },
  {
    title: "Technical & Specialist Roles",
    description:
      "Procurement engineers, draftsmen and other specialised professionals based on your job requirements.",
    icon: ShieldCheck,
  },
  
];

const sectors = [
  {
    id: "construction",
    title: "Construction & Engineering",
    subtitle: "Project and site professionals",
    description:
      "Staffing support for construction and engineering projects, including architects, engineers, surveyors, HSE and QA/QC professionals.",
    image: "/images/engineer.png",
    icon: HardHat,
  },
  {
    id: "corporate",
    title: "Corporate & Office",
    subtitle: "Business and administration",
    description:
      "Professional office personnel, including HR managers, accountants, executive secretaries and administrative assistants.",
    image: "/images/metro.jpg",
    icon: Building2,
  },
  {
    id: "manufacturing",
    title: "Manufacturing & Warehousing",
    subtitle: "Industrial operations",
    description:
      "Staffing solutions for manufacturing, warehouse and factory environments, including storekeeping and operational roles.",
    image: "/images/Industries4.jpeg",
    icon: Factory,
  },
  {
    id: "hospitality",
    title: "Hospitality & Services",
    subtitle: "Customer-facing roles",
    description:
      "Hospitality professionals such as chefs, waiters and waitresses, alongside drivers and other support personnel.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400",
    icon: Landmark,
  },
];

const benefitItems = [
  {
    title: "A large pool of qualified professionals",
    description:
      "Access experienced candidates across multiple disciplines, with CVs that can be submitted on the same day an enquiry is received.",
  },
  {
    title: "Save time and recruitment effort",
    description:
      "Candidate screening, shortlisting and interview coordination help reduce the time and effort involved in hiring.",
  },
  {
    title: "Flexible staffing support",
    description:
      "Find professionals for urgent vacancies, temporary cover, short-term assignments and long-term staffing requirements.",
  },
  {
    title: "Simplified employee administration",
    description:
      "Support with employee paperwork and arrangements relating to payroll, residency permits and insurance following final selection.",
  },
  {
    title: "Replacement support",
    description:
      "If a selected candidate does not meet expectations, replacement support is available with one week's notice.",
  },
];

export const technicalWorkforceContent = {
  divisionName: "HR Staffing Solutions",

  hero: {
    title: "HR Staffing Solutions",
    subtitle:
      "The right professionals for your business, whenever you need them.",
    breadcrumb: "Services",
    bgImage: "/videos/HR Staffing.mp4",
  },

  navigationLabel: "Explore this division",

  navigation: [
    { id: "overview", label: "Overview" },
    { id: "capabilities", label: "Staffing categories" },
    { id: "industries", label: "Industries we serve" },
    { id: "quality", label: "Why Pigeon" },
  ],

  overview: {
    eyebrow: "HR Staffing Solutions",
    title: "The right people.",
    accent: "At the right time.",
    paragraphs: [
      "People are at the heart of every business. Pigeon understands the importance of finding experienced professionals who meet the individual staffing requirements of your organisation.",
      "Whether you need to fill an urgent vacancy, provide temporary cover or strengthen your team for a longer assignment, we help connect your business with qualified candidates across multiple industries.",
    ],
    image: "/images/01.png",
    imageAlt: "Professionals collaborating in a workplace",
    imageCaption: "Professional talent for every business need.",
    imageLabel: "People make the difference",
    action: "Request Staffing Support",
  },

  capabilities: {
    eyebrow: "Who we provide",
    title: "Professionals across",
    accent: "every business function.",
    description:
      "From construction and engineering professionals to office, hospitality and operational staff, find the people your organisation needs.",
    items: capabilities,
    countLabel: "Staffing categories",
    action: "Request this role",
  },

  industries: {
    eyebrow: "Industries we serve",
    title: "Talent across",
    accent: "different industries.",
    description:
      "We support staffing requirements across construction, engineering, corporate offices, manufacturing, warehousing and hospitality.",
    items: sectors,
    countLabel: "Industry sectors",
  },

  quality: {
    eyebrow: "Why choose Pigeon",
    title: "Staffing made",
    accent: "simpler and more flexible.",
    description:
      "A structured candidate selection process and flexible staffing support help businesses respond to changing workforce requirements.",
    items: benefitItems,
  },

  portfolio: {
    eyebrow: "Our professional network",
    title: "Connecting businesses",
    accent: "with the right talent.",
    description:
      "Explore the industries and projects connected to Pigeon Engineering's wider experience and professional network.",
    image:
      "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageAlt: "Professional team working together",
    imageCaption: "People behind successful projects",
    href: "/projects",
    action: "Explore all projects",
  },

  faq: {
    title: "FAQ",
    items: [
      {
        question: "Does Pigeon provide short-term and long-term staffing?",
        answer:
          "Yes. Pigeon supports both short-term and long-term staffing requirements, including urgent vacancies, temporary employee cover and project-based assignments.",
      },
      {
        question: "How quickly can candidates be submitted?",
        answer:
          "Pigeon states that candidate CVs can be submitted on the same day an enquiry is received. Suitable options are shared based on the job profile, followed by interview coordination with shortlisted candidates.",
      },
      {
        question: "Which industries and roles do you cover?",
        answer:
          "Staffing categories include construction, engineering, office staff, manufacturing, management, warehouse and factory roles, hospitality and drivers.",
      },
      {
        question: "Do you assist with employee documentation?",
        answer:
          "Pigeon provides support with employee paperwork and arrangements relating to payroll through WPS, residency permits and insurance following final candidate selection.",
      },
    ],
  },

  contact: {
    eyebrow: "Start a conversation",
    title: "Looking for the right people for your business?",
    description:
      "Share the roles, number of professionals and staffing duration you require, or call us on +974 4411 9532.",
    image: handshakeImage,
    action: "Request Staffing Support",
    href: "/contact",
  },
};
