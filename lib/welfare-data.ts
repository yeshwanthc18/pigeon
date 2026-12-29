/**
 * Workers' Welfare copy, exactly as supplied in "Pigeon Workers' Welfare: Website Copy".
 * Edit the text here once; the page and the homepage band both read from it.
 */

export const WELFARE_PATH = "/workers-welfare";

export type ProofTile = {
  value: string;
  number?: number;
  suffix?: string;
  label: string;
};

export type ForumTab = { key: string; text: string };

export type FifaBar = { value: number; label: string; when: string };

export type GalleryPhoto = {
  src: string;
  caption: string;
  when: string;
  w: number;
  h: number;
};

export type ClosingCard = { label: string; text: string; href: string };

/* ───────── Homepage band ───────── */
export const band = {
  eyebrow: "Workers' Welfare",
  headline: "Our employees are our backbone. Their welfare is our priority.",
  body: "We follow Qatar Labour Law in full, and we go further where our clients and projects ask for more. In 2019, the Supreme Committee for Delivery & Legacy recognised Pigeon for Excellence in Workers' Welfare.",
  button: "Workers' welfare at Pigeon",
};

export const proofTiles: ProofTile[] = [
  { value: "98%", number: 98, suffix: "%", label: "Ethical recruitment audit score from Impactt Ltd, the Supreme Committee's independent monitor" },
  { value: "1 of 6", label: "Contractors recognised for Excellence in Workers' Welfare, Supreme Committee, 2019" },
  { value: "Monthly", label: "Workers' Welfare Forum meetings with elected representatives" },
  { value: "24/7", label: "Group life insurance cover for all employees" },
];

/* ───────── Page ───────── */
export const hero = {
  title: "Workers' Welfare\nat Pigeon",
  subhead:
    "Our employees are our backbone, and their welfare is our priority. This has guided how we operate for more than 20 years.",
  primary: { label: "Work with us", href: "/contact" },
  secondary: { label: "Find a job", href: "/find-job" },
  image: "/images/welfare/welfare-3.jpg",
};

export const compliance = {
  id: "labour-law",
  nav: "Labour Law",
  title: "Full compliance with Qatar Labour Law",
  intro:
    "Our starting point is full compliance with Qatar Labour Law and related regulations. For every worker we employ, we:",
  items: [
    "Pay wages on time through the Wage Protection System",
    "Issue a clear employment contract",
    "Charge no recruitment fees",
    "Provide accommodation and food",
    "Maintain medical cover",
    "Respect working hours, overtime, leave and end-of-service benefits",
  ],
  insurance:
    "On top of the legal requirements, all our employees are covered under a Group Life Insurance Policy, 24 hours a day, at work and outside it. Client and project standards are built on this base.",
};

export const lredc = {
  id: "lredc",
  nav: "LREDC, 2015",
  title: "Recognised by LREDC in 2015",
  paragraphs: [
    "In February 2015, before the Supreme Committee's Workers' Welfare Standards came into effect in 2016, Lusail Real Estate Development Company (LREDC) issued Pigeon a formal Letter of Appreciation for our workers' accommodation on the Lusail Development CP5B project.",
    "Inspections by LREDC and its stakeholders showed steady improvement in quality and HSE standards at the accommodation. The letter noted the positive trend in the wellbeing and welfare of our workers.",
  ],
  link: "View the letter on our Media page",
};

export const clients = {
  id: "major-clients",
  nav: "Major clients",
  title: "Qatar Rail, Ashghal and major infrastructure clients",
  body: "We have supported projects connected with Qatar Rail, Ashghal and other national developments. Our accommodation, welfare systems, recruitment practices and day-to-day management meet these clients' requirements for living conditions, food, transport, medical access and recruitment, on rail, road and utility projects alike.",
  clients: ["Qatar Rail", "Ashghal", "Other national developments"],
  requirements: ["Living conditions", "Food", "Transport", "Medical access", "Recruitment"],
  projects: ["Rail", "Road", "Utility"],
};

export const fifa = {
  id: "fifa",
  nav: "FIFA stadiums",
  title: "FIFA World Cup Qatar 2022 stadiums",
  body: "In May 2016, Pigeon was appointed as a subcontractor for all FIFA stadium projects, including Lusail Stadium, Al Bayt, Ahmad Bin Ali, Al Thumama, Khalifa Stadium and Education City Stadium. On these projects we worked to the Supreme Committee for Delivery & Legacy's Workers' Welfare Standards.",
  stadiums: ["Lusail Stadium", "Al Bayt", "Ahmad Bin Ali", "Al Thumama", "Khalifa Stadium", "Education City Stadium"],
  progressText: "Our ethical recruitment audit score rose from 64% in 2016 to 98.14% by late 2018.",
  bars: [
    { value: 64, label: "64%", when: "2016" },
    { value: 98.14, label: "98.14%", when: "Late 2018" },
  ] as FifaBar[],
  points: [
    "Impactt Ltd, the Supreme Committee's independent external monitor, gave Pigeon a compliance score of 98% in its ethical recruitment audit.",
    "We joined the Supreme Committee's recruitment-fee reimbursement scheme early, covering approximately 2,500 workers on SC and non-SC projects. Over QAR 5 million has been paid across Pigeon Engineering and its affiliate companies.",
    "We were among the first to give our workforce an annual air-ticket allowance.",
    "We work only with recruitment agencies registered with the Ministry of Labour, and we interview candidates directly, so each person knows their rights, job role, contract and Qatari law before joining.",
  ],
  recognition:
    "On 21 January 2019, the Supreme Committee featured Pigeon under “Excellence in Workers' Welfare” at its Programme Worker Welfare Forum. Pigeon was one of six contractors recognised in this category.",
  milestonesTitle: "Key milestones from this period",
  milestones: [
    "Workers' Welfare Forums formed, with elected representatives",
    "Employees moved to SC-approved Labour City accommodation",
    "First-aid unit licensed by MOPH, with an accommodation nurse",
    "First aiders and fire wardens certified",
    "Contracts ended with non-licensed recruitment agencies",
    "New-starter checklist introduced",
    "Full handover of passports to employees",
    "Workers' Welfare Forum elections held every year",
  ],
};

export const forum = {
  id: "forum",
  nav: "Welfare Forum",
  title: "Workers' Welfare Forum",
  // The two paragraphs, split into the three tabs. Together they read exactly as supplied.
  tabs: [
    { key: "Elected each year", text: "Each year, our workers elect their representatives, by nationality, in a formal election." },
    {
      key: "Met every month",
      text: "The representatives meet every month with our Workers' Welfare Officer to raise matters on accommodation, food, transport, safety, welfare and daily living.",
    },
    {
      key: "Followed up",
      text: "Each meeting is minuted and each point is followed up. Workers can raise concerns without fear of retaliation.",
    },
  ] as ForumTab[],
  visit:
    "Representatives of the International Labour Organization (ILO), the Ministry of Labour and the Supreme Committee attended our Workers' Welfare Forum elections in 2019 and 2020. Their visits supported a study on how elected worker representatives affect employer-worker relationships, and helped inform the wider discussion on joint worker-employer committees in Qatar.",
  visitors: ["ILO", "Ministry of Labour", "Supreme Committee"],
  visitYears: ["2019", "2020"],
};

export const standard = {
  id: "standard",
  nav: "Our standard today",
  title: "Our standard today",
  paragraphs: [
    "From Qatar Labour Law, to LREDC's recognition in 2015, to the Supreme Committee programme, our approach has stayed the same. We keep our welfare standards above what the industry requires, on every project we take on.",
    "Workers' welfare is part of how we recruit, employ, appreciate and listen to our people. Our workforce and our clients can expect that standard from Pigeon Engineering.",
  ],
};

export const closing: ClosingCard[] = [
  { label: "For clients", text: "Talk to us about your workforce requirement", href: "/contact" },
  { label: "For job seekers", text: "View current openings", href: "/find-job" },
];

/* ───────── Gallery: "Moments from the years", newest first ───────── */
export const gallery = {
  title: "Moments from the years",
  photos: [
    { src: "/images/welfare/welfare-1.jpg", w: 900, h: 600, when: "2020", caption: "Ministry of Labour, ILO Qatar and Supreme Committee representatives with our CEO and General Manager at the Workers' Welfare Forum election" },
    { src: "/images/welfare/welfare-2.jpg", w: 900, h: 596, when: "2020", caption: "ILO and Supreme Committee representatives present prizes to workers at the Workers' Welfare Forum election" },
    { src: "/images/welfare/welfare-3.jpg", w: 900, h: 600, when: "February 2020", caption: "Celebrating 15 years with our employees" },
    { src: "/images/welfare/welfare-4.jpg", w: 900, h: 402, when: "August 2019", caption: "Pigeon Engineering featured in Gulf Times" },
    { src: "/images/welfare/welfare-5.jpg", w: 900, h: 433, when: "March 2019", caption: "Gulf Times covers our Workers' Welfare Forum election" },
    { src: "/images/welfare/welfare-6.jpg", w: 900, h: 786, when: "February 2019", caption: "Gulf Times covers Pigeon's Sports Day" },
    { src: "/images/welfare/welfare-7.jpg", w: 900, h: 424, when: "2018", caption: "Our team at the Workers' Cup, featured by the tournament's organisers" },
    { src: "/images/welfare/welfare-8.jpg", w: 900, h: 600, when: "2014", caption: "International Labour Day at our workers' accommodation, with our CEO and senior management" },
  ] as GalleryPhoto[],
};

export const welfareSections = [compliance, lredc, clients, fifa, forum, standard];
