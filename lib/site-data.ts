import {
  Wrench,
  HardHat,
  Flame,
  Users,
  ShieldCheck,
  Building2,
  Factory,
  Gauge,
  Briefcase,
  Award,
  Target,
  Eye,
  HeartHandshake,
  TrendingUp,
  Globe,
  Zap,
  BriefcaseBusiness,
  Sparkles,
  Broom,
  CalendarDays,
  Globe2,
  Layers,
  UsersRound,
  ConciergeBell,
  CalendarCheck,
} from 'lucide-react';
import {

  Cpu,
  HeartPulse,
  ShoppingBag,
} from "lucide-react";

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/sectors', label: 'Sectors' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];


export const stats = [
  {
    value: 2004,
    suffix: "",
    label: "In Qatar Since",
    icon: CalendarDays,
  },
  {
    value: 3000,
    suffix: "+",
    label: "People in Our Team",
    icon: Users,
  },
  {
    value: 8,
    suffix: "",
    label: "Nations, One Team",
    icon: Globe2,
  },
  {
    value: 7,
    suffix: "",
    label: "Services Under One Roof",
    icon: Layers,
  },
];



import {

  Hotel,

} from "lucide-react";

export const services = [
  {
    icon: HardHat,
    title: "Civil Construction Works",
    short: "Civil Construction & Infrastructure",
    href: "/services/construction",
    description:
      "Construction and subcontracting for commercial, residential, retail, healthcare and infrastructure projects.",
    features: [
      "Civil Construction",
      "Structural Works",
      "Commercial Construction",
      "Residential Construction",
      "Infrastructure Development",
      "Subcontracting Services",
    ],
  },
  {
    icon: Wrench,
    title: "Technical Workforce Solutions",
    short: "Skilled Civil & MEP Workforce",
    href: "/services/technical-manpower",
    description:
      "Qualified civil and MEP teams, from senior engineers to site trades, for Qatar's most demanding projects.",
    features: [
      "Civil Engineers",
      "MEP Engineers & Technicians",
      "Skilled Workforce",
      "Supervisors & Foremen",
      "HSE Professionals",
      "Project-based Deployment",
    ],
  },
  {
    icon: UsersRound,
    title: "Staffing Solutions",
    short: "Recruitment & Workforce Staffing",
    href: "/services/hr-staffing",
    description:
      "Professionals for site and office roles, short or long term, with suitable CVs often on the same day.",
    features: [
      "Talent Acquisition",
      "Permanent Recruitment",
      "Contract Staffing",
      "Office Professionals",
      "Candidate Screening",
      "Workforce Planning",
    ],
  },
  {
    icon: ConciergeBell,
    title: "Hospitality Services",
    short: "Professional Hospitality Support",
    href: "/services/hospitality",
    description:
      "Trained teams for hotels, venues and guest-facing operations.",
    features: [
      "Hotel Staffing",
      "Housekeeping Services",
      "Guest Services",
      "Front Office Support",
      "Hospitality Personnel",
      "Venue Support",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Event Management",
    short: "Event Staffing & Coordination",
    href: "/services/event-management",
    description:
      "Staffing, coordination and on-the-day support for sporting and corporate events.",
    features: [
      "Event Staffing",
      "Sports Event Support",
      "Corporate Event Support",
      "Event Coordination",
      "Venue Operations",
      "On-site Event Support",
    ],
  },
  {
    icon: Building2,
    title: "Facilities Management",
    short: "Integrated Facility Solutions",
    href: "/services/facility-management",
    description:
      "Cleaning and facilities services for offices, hotels, schools, hospitals, stadiums and sites.",
    features: [
      "Commercial Cleaning",
      "Industrial Cleaning",
      "Facility Maintenance",
      "Housekeeping Services",
      "Building Management",
      "Operational Support",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Security Services",
    short: "Professional Security Solutions",
    href: "/services/security",
    description:
      "Professional security personnel through Pigeon Security Services.",
    features: [
      "Security Personnel",
      "Site Security",
      "Access Control",
      "Visitor Management",
      "Patrolling Services",
      "Security Operations Support",
    ],
  },
];


export const sectors = [
  {
    icon: Building2,
    title: "Engineering & Construction",
    description:
      "Skilled workforce and professional support for residential, commercial, infrastructure, and large-scale engineering and construction projects across Qatar.",
    image: "/images/Industries1.jpeg",
    stats: { projects: "200+", scale: "Engineering Projects" },
  },
  {
    icon: Flame,
    title: "Oil & Gas",
    description:
      "Specialized manpower and operational support for oil and gas facilities, energy infrastructure, refineries, and petrochemical operations.",
    image: "/images/Industries3.jpeg",
    stats: { projects: "50+", scale: "Energy Projects" },
  },
  {
    icon: Users,
    title: "Hospitality & Events",
    description:
      "Professional staffing and workforce solutions for hotels, hospitality operations, major events, entertainment venues, and large-scale gatherings.",
    image: "/images/Industries4.jpeg",
    stats: { projects: "100+", scale: "Events Supported" },
  },
  {
    icon: Cpu,
    title: "IT & Technology",
    description:
      "Technology-focused workforce and professional support for IT operations, digital infrastructure, technical services, and business systems.",
    image: "/images/Industries2.jpeg",
    stats: { projects: "50+", scale: "Technical Assignments" },
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Wellness",
    description:
      "Dedicated staffing and operational support for healthcare facilities, wellness centres, and organisations focused on health and wellbeing.",
    image: "/images/Industries4.jpeg",
    stats: { projects: "30+", scale: "Healthcare Assignments" },
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-commerce",
    description:
      "Workforce and operational support for retail businesses, commercial outlets, distribution operations, and growing e-commerce businesses.",
    image: "/images/Industries1.jpeg",
    stats: { projects: "100+", scale: "Retail Assignments" },
  },
];

export const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To deliver exceptional engineering and manpower solutions that drive Qatar\u2019s development vision, maintaining the highest standards of safety, quality, and reliability.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'To be Qatar\u2019s most trusted engineering partner, recognized for excellence in project support, MEP, civil construction, and manpower outsourcing across all major industries.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Values',
    description:
      'Integrity, safety, excellence, and customer focus guide everything we do. We invest in our people and partnerships to build lasting relationships and deliver outstanding results.',
  },
];


export const milestones = [
  {
    year: "2004–2009",
    title: "Foundation & Identity",
    description: [
      "Founded in Doha by R.K. Sharma in 2004 as Al Maymoon Trading and Services.",
      "Rebranded in 2009 as Pigeon Engineering Projects, Trading & General Services W.L.L.",
      "Established the company's current legal and market identity."
    ],
    image: "/images/timeline/2009.jpg",
    imageAlt: "Pigeon Engineering's foundation and early journey in Qatar",
  },
  {
    year: "2011–2015",
    title: "Building Qatar's Future",
    description: [
      "Secured the Ras Laffan Emergency Safety College project worth QAR 39.9 million as a preferred Civil & MEP supplier.",
      "Awarded the CP5B & CP3 Lusail Project with Samsung C&T, worth QAR 81.5 million, with over 1,000 manpower.",
      "Contributed to the Lusail Expressway project with Hyundai.",
      "Received a letter of appreciation from Lusail Real Estate Development Company (LREDC) for excellent compliance and accommodation standards, achieving 91% compliance."
    ],
    image: "/images/timeline/2011 - Raslaffan Emergency & Safety College.webp",
    imageAlt: "Major infrastructure and construction developments in Qatar",
  },
  {
    year: "2016–2018",
    title: "Landmark Projects & Global Expansion",
    description: [
      "Awarded finishing works for the renovation of Khalifa Stadium at Aspire Zone, marking Pigeon's first FIFA stadium project.",
      "Awarded the Al Bayt Stadium project, the opening and semi-final venue for FIFA World Cup 2022.",
      "Contributed to Lusail Stadium and Education City Stadium, two major FIFA World Cup venues.",
      "Worked on Doha Metro's Education City Major Station and Goldline Underground projects.",
      "Contributed to Al Thumama Stadium and Al Bustan Street South.",
      "Adopted Supreme Committee (SC) Workers' Welfare Standards, achieving 98% Impactt Ltd compliance.",
      "Established a legal entity in Nepal, marking international expansion.",
      "Initiated recruitment fee reimbursement for employees, disbursing QAR 4.5 million over 24 months."
    ],
    image: "/images/timeline/2016.jpg",
    imageAlt: "Landmark stadium and infrastructure projects across Qatar",
  },
  {
    year: "2019–2021",
    title: "Excellence & Diversification",
    description: [
      "Expanded into professional contract staffing services for white-collar positions.",
      "Received the SC Excellence in Workers' Welfare Award as one of six recognized contractors.",
      "Featured in the Supreme Committee's Contractor in Focus initiative.",
      "Contributed to the Doha Port Redevelopment – MINA District project.",
      "Achieved ISO 45001:2018 certification, initially through DAK and subsequently through UKAS in 2022.",
      "Established the first Workers' Welfare Forum in the presence of the International Labour Organization, Supreme Committee and Ministry of Labour, with 591 workers participating in the election.",
      "Contributed to Hamad International Airport Taxiway expansion and HIA Terminal Expansion projects.",
      "Established Pigeon Security Services.",
      "Introduced mandatory Group Life Insurance for all employees, covering death, permanent disability, medical expenses and repatriation."
    ],
    image: "/images/timeline/2019 February - Sports Day - Futsal Tournament Organized.jpeg",
    imageAlt: "Pigeon Engineering's operational growth and workforce achievements",
  },
  {
    year: "2022–2024",
    title: "Global Events & International Growth",
    description: [
      "Re-entered Oil & Gas projects through North Field Expansion EPC1 with CCC and EPC2 with Samsung C&T.",
      "Entered sporting event staffing through FIFA World Cup 2022, supporting concessions, VIP hospitality, Corniche operations and stadium services.",
      "Achieved staffing peaks of 642 and 412 across multiple FIFA event packages.",
      "Established the Saudi Arabia branch in 2023.",
      "Established the Oman branch in 2023.",
      "Supported the AFC Asian Cup 2023, held in January–February 2024, achieving a peak deployment of 881 staff – the largest single-event deployment."
    ],
    image: "/images/timeline/2021 July - Staff Refreshment Programme at Banana Island.jpeg",
    imageAlt: "International expansion and major sporting event operations",
  },
  {
    year: "2026",
    title: "A New Chapter",
    description: [
      "Celebrating 22 years of progress since the company's establishment in 2004.",
      "Introduced a refreshed brand identity.",
      "Reaffirmed the commitment to 'Empowering People. Delivering Excellence.'"
    ],
    image: "/images/06.png",
    imageAlt: "Pigeon Engineering's renewed vision and brand identity",
  },
];


export const testimonials = [
  {
    name: 'Ahmed Al-Mansoori',
    role: 'Project Director',
    company: 'Leading Construction Firm',
    quote:
      'Pigeon Engineering has been an outstanding partner. Their MEP expertise and manpower reliability have been critical to our project success.',
  },
  {
    name: 'James Robertson',
    role: 'Operations Manager',
    company: 'Oil & Gas Major',
    quote:
      'Their technical staffing for our refinery turnaround was exceptional. Qatar Energy-approved HSE officers who delivered on time and on budget.',
  },
  {
    name: 'Sarah Williams',
    role: 'Facilities Manager',
    company: 'Property Development Group',
    quote:
      'From villas to high-rises, Pigeon\u2019s civil and electro-mechanical teams consistently deliver quality work with an unwavering commitment to safety.',
  },
];

export const careerOpenings = [
  { title: 'HSE Officer (Qatar Energy Approved)', department: 'Health & Safety', location: 'Doha, Qatar', type: 'Full-Time', urgent: true },
  { title: 'Contract Administrator', department: 'Administration', location: 'Doha, Qatar', type: 'Full-Time', urgent: true },
  { title: 'Quantity Surveyor (Roads & Infrastructure)', department: 'Engineering', location: 'Doha, Qatar', type: 'Full-Time', urgent: true },
  { title: 'MEP QA/QC Inspector', department: 'Quality Control', location: 'Doha, Qatar', type: 'Full-Time', urgent: false },
  { title: 'Mechanical Engineer', department: 'Engineering', location: 'Doha, Qatar', type: 'Full-Time', urgent: false },
  { title: 'Electrical Engineer', department: 'Engineering', location: 'Doha, Qatar', type: 'Full-Time', urgent: false },
  { title: 'Civil Site Supervisor', department: 'Construction', location: 'Doha, Qatar', type: 'Full-Time', urgent: false },
  { title: 'Instrumentation Technician', department: 'Technical', location: 'Doha, Qatar', type: 'Contract', urgent: false },
];

export const certifications = [
  'ISO 9001 Quality Management',
  'ISO 45001 Occupational health and safety',
  "ICV In-Country Value certification, Qatar",
  'OHSAS 18001 Health & Safety',
  'SC Approved Security Services',
  'Qatar Energy Approved HSE',
];

export const heroImage =
  'https://images.pexels.com/photos/6224560/pexels-photo-6224560.jpeg?auto=compress&cs=tinysrgb&w=1920';
export const heroImage2 =
  'https://images.pexels.com/photos/5987842/pexels-photo-5987842.jpeg?auto=compress&cs=tinysrgb&w=1200';
export const dohaSkyline =
  'https://images.pexels.com/photos/38941832/pexels-photo-38941832.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const engineersImage =
  '/images/about.jpeg';
export const workerImage =
  '/images/Testimonials.png';
export const femaleEngineerImage =
  'https://images.pexels.com/photos/8961126/pexels-photo-8961126.jpeg?auto=compress&cs=tinysrgb&w=1200';
export const refineryImage =
  'https://images.pexels.com/photos/5884386/pexels-photo-5884386.jpeg?auto=compress&cs=tinysrgb&w=1200';
export const handshakeImage =
  'https://images.pexels.com/photos/7792841/pexels-photo-7792841.jpeg?auto=compress&cs=tinysrgb&w=1200';

export const lucideIcons = {
  Wrench, HardHat, Flame, Users, ShieldCheck, Building2, Factory, Gauge,
  Briefcase, Award, Target, Eye, HeartHandshake, TrendingUp, Globe, Zap,
};
