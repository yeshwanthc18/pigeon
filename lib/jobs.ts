export type Job = {
  id: string;
  title: string;
  division: string;
  location: string;
  type: "Full-time" | "Contract";
  postedAt: string;
  closingDate: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export const divisions = [
  "Construction",
  "Manpower",
  "Cleaning / FM",
  "HR",
  "Security",
  "IT",
];

export const jobs: Job[] = [
  {
    id: "PEG-2026-001",
    title: "Civil Site Engineer",
    division: "Construction",
    location: "Doha, Qatar",
    type: "Full-time",
    postedAt: "2026-11-01",
    closingDate: "2026-12-01",
    summary:
      "Support the planning, coordination and execution of civil construction activities while maintaining project quality and safety standards.",
    responsibilities: [
      "Coordinate daily site activities and subcontractors",
      "Monitor work progress against project schedules",
      "Review drawings, specifications and site requirements",
      "Coordinate inspections and quality documentation",
      "Maintain compliance with site health and safety procedures",
    ],
    requirements: [
      "Degree or diploma in Civil Engineering",
      "Relevant site engineering experience",
      "Ability to interpret technical drawings",
      "Good communication and coordination skills",
      "Qatar experience is an advantage",
    ],
  },
  {
    id: "PEG-2026-002",
    title: "MEP Technician",
    division: "Construction",
    location: "Lusail, Qatar",
    type: "Contract",
    postedAt: "2026-10-28",
    closingDate: "2026-11-28",
    summary:
      "Carry out installation, maintenance and troubleshooting of mechanical, electrical or plumbing systems.",
    responsibilities: [
      "Perform assigned MEP installation and maintenance tasks",
      "Identify and report technical issues",
      "Follow approved drawings and work instructions",
      "Maintain safe working practices",
    ],
    requirements: [
      "Technical qualification in an MEP trade",
      "Relevant hands-on experience",
      "Knowledge of tools and equipment",
      "Ability to work as part of a site team",
    ],
  },
  {
    id: "PEG-2026-003",
    title: "General Helpers",
    division: "Manpower",
    location: "Doha, Qatar",
    type: "Contract",
    postedAt: "2026-10-25",
    closingDate: "2026-11-25",
    summary:
      "Provide general site and operational support to project teams across assigned work locations.",
    responsibilities: [
      "Assist skilled workers with daily activities",
      "Maintain clean and organised work areas",
      "Move materials and equipment as instructed",
      "Follow supervisor instructions and safety procedures",
    ],
    requirements: [
      "Ability to perform physical tasks",
      "Willingness to work in a team",
      "Basic understanding of workplace safety",
    ],
  },
  {
    id: "PEG-2026-004",
    title: "Housekeeping Supervisor",
    division: "Cleaning / FM",
    location: "Doha, Qatar",
    type: "Full-time",
    postedAt: "2026-10-20",
    closingDate: "2026-11-20",
    summary:
      "Supervise housekeeping operations and ensure service standards are maintained across assigned facilities.",
    responsibilities: [
      "Allocate duties and supervise housekeeping teams",
      "Monitor cleaning quality and service delivery",
      "Manage supplies and daily checklists",
      "Report operational issues to management",
    ],
    requirements: [
      "Experience in housekeeping or facilities operations",
      "Supervisory and team coordination skills",
      "Good communication skills",
    ],
  },
  {
    id: "PEG-2026-005",
    title: "HR Coordinator",
    division: "HR",
    location: "Doha, Qatar",
    type: "Full-time",
    postedAt: "2026-10-15",
    closingDate: "2026-11-15",
    summary:
      "Support recruitment coordination, employee documentation and day-to-day human resources administration.",
    responsibilities: [
      "Coordinate interview schedules and candidate communication",
      "Maintain employee records and documentation",
      "Support onboarding and joining formalities",
      "Assist with HR reports and administrative tasks",
    ],
    requirements: [
      "Degree or diploma in HR or a related field",
      "Experience in HR administration",
      "Strong organisational and communication skills",
    ],
  },
  {
    id: "PEG-2026-006",
    title: "Security Officer",
    division: "Security",
    location: "Doha, Qatar",
    type: "Contract",
    postedAt: "2026-10-10",
    closingDate: "2026-11-10",
    summary:
      "Support site and facility security operations through access monitoring, patrols and incident reporting.",
    responsibilities: [
      "Monitor entry and exit points",
      "Conduct routine patrols",
      "Maintain visitor and incident records",
      "Escalate security concerns to supervisors",
    ],
    requirements: [
      "Relevant security experience",
      "Professional communication and observation skills",
      "Ability to work shifts",
      "Valid local requirements or licences where applicable",
    ],
  },
  {
    id: "PEG-2026-007",
    title: "IT Support Technician",
    division: "IT",
    location: "Doha, Qatar",
    type: "Full-time",
    postedAt: "2026-10-05",
    closingDate: "2026-11-05",
    summary:
      "Provide first-line technical support for workplace devices, software and IT systems.",
    responsibilities: [
      "Respond to IT support requests",
      "Troubleshoot hardware and software issues",
      "Assist with device setup and user access",
      "Maintain basic IT asset records",
    ],
    requirements: [
      "Diploma or degree in IT or a related discipline",
      "Knowledge of Windows and common business applications",
      "Good troubleshooting and communication skills",
    ],
  },
];

export function getJobById(id: string) {
  return jobs.find((job) => job.id === id);
}

export function getRelatedJobs(job: Job) {
  return jobs
    .filter(
      (item) =>
        item.division === job.division && item.id !== job.id
    )
    .slice(0, 3);
}