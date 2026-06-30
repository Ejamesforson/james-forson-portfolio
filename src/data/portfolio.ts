export const personalInfo = {
  name: "James Ebukeley Forson",
  title: "Data Analytics & IT Professional",
  location: "Paisley, Scotland, UK",
  email: "forsonjames@ymail.com",
  phone: "+44 7404 116196",
  profile:
    "Analytically minded IT and data professional with a Master's degree in Information Technology and over 15 years of experience collecting, managing, and interpreting complex health data. Skilled in data quality assurance, record management, reporting, and translating datasets into actionable insights.",
  cvPath: "/James_Forson_CV.pdf",
} as const;

export const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "4", label: "Roles Held" },
  { value: "2", label: "Countries" },
] as const;

export type SkillCategory = {
  title: string;
  icon: string;
  skills: string[];
  size: "large" | "medium" | "small";
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Data & Analytics",
    icon: "BarChart3",
    skills: [
      "Data collection & validation",
      "Health informatics",
      "Database record management",
      "Data reporting",
      "Trend analysis",
      "KPI monitoring",
      "Care outcome metrics",
    ],
    size: "large",
  },
  {
    title: "IT & Systems",
    icon: "Monitor",
    skills: [
      "MSc Information Technology (in progress)",
      "Digital record-keeping",
      "MS Office Suite",
      "EHR / patient management systems",
    ],
    size: "medium",
  },
  {
    title: "Data Governance",
    icon: "ShieldCheck",
    skills: [
      "GDPR compliance",
      "Ethical data practice",
      "Audit trail maintenance",
    ],
    size: "small",
  },
  {
    title: "Communication",
    icon: "FileText",
    skills: [
      "Report writing",
      "Stakeholder communication",
      "Data presentation",
    ],
    size: "small",
  },
  {
    title: "Soft Skills",
    icon: "Brain",
    skills: [
      "Analytical thinking",
      "Problem-solving",
      "Attention to detail",
      "Adaptability",
      "Cross-cultural competency",
    ],
    size: "medium",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  isGhana?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    role: "Production Operative (Data & Process Support)",
    company: "Premier Produce Scotland Ltd",
    location: "Glasgow, UK",
    period: "Jan 2026 – Present",
    bullets: [
      "Monitored and recorded production output data ensuring accuracy in operational metrics",
      "Identified process inefficiencies and escalated findings to supervisors",
      "Maintained structured logs aligned with quality control standards",
    ],
  },
  {
    role: "Care Support Worker & Data Recorder",
    company: "DLC Care",
    location: "Glasgow, UK",
    period: "Jun 2025 – Dec 2025",
    bullets: [
      "Maintained accurate digital daily records on client health status and care plan progress",
      "Collected clinical measurements and flagged anomalies for clinical review",
      "Supported compliance with information governance standards",
    ],
  },
  {
    role: "Health Promotion Officer & Public Health Data Analyst",
    company: "Ghana Health Service",
    location: "Half Assini Government Hospital, Ghana",
    period: "Feb 2017 – Apr 2025",
    isGhana: true,
    bullets: [
      "Collected, validated, and analysed community health data for intervention planning",
      "Monitored chronic disease patient datasets and identified health outcome trends",
      "Produced health reports and presented findings to clinical stakeholders",
      "Coordinated immunisation data for children under five",
    ],
  },
  {
    role: "Community Health Nurse & Records Coordinator",
    company: "Ghana Health Service",
    location: "St Martin De Porres Hospital, Eikwe, Ghana",
    period: "Mar 2007 – Jan 2017",
    isGhana: true,
    bullets: [
      "Managed patient records for chronic disease and special-needs clients",
      "Organised vaccination programme data and maintained immunisation registers",
      "Delivered family planning counselling with confidential record management",
    ],
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  gradient: string;
};

export const education: EducationItem[] = [
  {
    degree: "MSc Information Technology",
    institution: "University of the West of Scotland",
    period: "May 2025 – May 2026",
    gradient: "from-[#7C3AED] to-[#00D4FF]",
  },
  {
    degree: "Bachelor of Public Health (Health Promotion)",
    institution: "University of Health and Allied Sciences, Ghana",
    period: "Sept 2020 – May 2023",
    gradient: "from-[#00D4FF] to-[#0A9B8E]",
  },
  {
    degree: "Level 2 Certificate – Personal Support Worker",
    institution: "La Plage Meta",
    period: "May 2024",
    gradient: "from-[#7C3AED] to-[#EC4899]",
  },
  {
    degree: "Diploma in Health Promotion",
    institution: "University College of Health and Wellbeing, Kintampo, Ghana",
    period: "Sept 2012 – Aug 2014",
    gradient: "from-[#0A9B8E] to-[#7C3AED]",
  },
  {
    degree: "Certificate in Community Health Nursing",
    institution: "Nursing and Midwifery Training School, Esiama, Ghana",
    period: "Sept 2004 – Dec 2006",
    gradient: "from-[#EC4899] to-[#00D4FF]",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const additionalInfo = [
  "Right to work in the UK",
  "Fluent in English",
  "International experience across UK and Ghana",
] as const;
