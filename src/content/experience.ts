/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EXPERIENCE: Career & academic log.
 *
 *  Chronological timeline of education, employment, internships, and research.
 *  `end: null` renders as "Present".
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type ExperienceType =
  | "work"
  | "internship"
  | "freelance"
  | "education"
  | "certification"
  | "project"
  | "oss";

export const experienceTypeLabel: Record<ExperienceType, string> = {
  work: "Employment",
  internship: "Internship",
  freelance: "Freelance",
  education: "Education",
  certification: "Certification",
  project: "Project",
  oss: "Open source",
};

export type ExperienceEntry = {
  type: ExperienceType;
  /** Free-form so you can use "2024", "Mar 2024", etc. */
  start: string;
  end: string | null;
  role: string;
  organization: string;
  /** Optional link to the organisation, credential, or repo. */
  href?: string;
  location?: string;
  description: string;
  /** A few key technologies or keywords (optional). */
  tags?: string[];
  placeholder?: boolean;
};

export const experience: ExperienceEntry[] = [
  {
    type: "work",
    start: "Mar 2026",
    end: null,
    role: "Software Engineer",
    organization: "Badan Pusat Statistik",
    location: "Jakarta, Indonesia",
    href: "https://bps.go.id",
    description:
      "Assigned to the Bureau of General Affairs and Public Relations at Statistics Indonesia, serving as dedicated IT Support and technical specialist to maintain digital systems, troubleshoot technical operations, and facilitate smooth day-to-day bureau activities and public relations initiatives.",
    tags: [
      "IT Support",
      "Digital Infrastructure",
      "Technical Support",
      "System Operations",
      "General Affairs & PR",
    ],
    placeholder: false,
  },
  {
    type: "education",
    start: "2021",
    end: "2025",
    role: "D-IV Computational Statistics (Information Systems)",
    organization: "Politeknik Statistika STIS",
    location: "Jakarta, Indonesia",
    href: "https://stis.ac.id",
    description:
      "Ranked 5th in the graduating class of the D-IV Computational Statistics program (Information Systems specialization) with Cum Laude honors (3.88 / 4.00 GPA). Focused on software engineering, distributed systems, large-scale data pipelines, and statistical computing.",
    tags: [
      "Rank 5 in Program",
      "Cum Laude (GPA 3.88)",
      "Information Systems",
      "Computational Statistics",
      "Software Engineering",
      "Data Pipelines",
    ],
    placeholder: false,
  },
  {
    type: "internship",
    start: "Jul 2024",
    end: "Sep 2024",
    role: "Software Engineer, Data Engineer & Public Relations Intern",
    organization: "BPS Kabupaten Lampung Utara",
    location: "Lampung Utara, Indonesia",
    href: "https://lampungutarakab.bps.go.id",
    description:
      "Designed regional software tools and automated data pipelines to support regional statistical dissemination. Handled data engineering tasks, survey data processing, and public relations initiatives for official statistical outputs.",
    tags: [
      "Software Engineering",
      "Data Engineering",
      "Automation",
      "Public Relations",
      "Regional Statistics",
    ],
    placeholder: false,
  },
  {
    type: "freelance",
    start: "Jun 2021",
    end: "Jun 2023",
    role: "Chemistry Tutor",
    organization: "WujudkanAsamu.Id",
    location: "Indonesia",
    href: "https://www.instagram.com/wujudkanasamu.id",
    description:
      "Mentored and tutored high school and college preparatory students in advanced chemistry concepts, analytical problem solving, and national exam preparation.",
    tags: ["Chemistry", "Tutoring", "Mentorship", "Problem Solving"],
    placeholder: false,
  },
  {
    type: "education",
    start: "Jun 2018",
    end: "May 2021",
    role: "High School Diploma (Mathematics & Natural Sciences)",
    organization: "SMAN 3 Kota Bumi",
    location: "Lampung, Indonesia",
    href: "https://www.instagram.com/sman3ktb",
    description:
      "Graduated with a focus on Mathematics and Natural Sciences. Active in student leadership and academic organizations as a Student Council Executive for Academic & Achievement Development and Head of the Chemistry Division at the Science Center.",
    tags: [
      "Mathematics & Science",
      "Student Council",
      "Science Center",
      "Academic Leadership",
    ],
    placeholder: false,
  },
];
