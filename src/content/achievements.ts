/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  HONORS & AWARDS (PRESTASI)
 *
 *  Academic distinctions, competitive olympiads, athletic/e-sports tournaments,
 *  and institutional recognitions.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type AwardCategory = "academic" | "competition" | "esports";

export const awardCategoryLabels: Record<AwardCategory, string> = {
  academic: "Academic & Honors",
  competition: "Science & Competitions",
  esports: "E-Sports & Tournaments",
};

export type Achievement = {
  slug: string;
  title: string;
  award: string;
  tier: "gold" | "silver" | "bronze" | "academic" | "finalist";
  event: string;
  issuer: string;
  date: string;
  year: number;
  category: AwardCategory;
  level: "National" | "Regional" | "Regency / Regional" | "Inter-Collegiate" | "Institutional" | (string & {});
  associatedWith?: string;
  description: string;
  tags: string[];
  link?: string;
};

export const achievements: Achievement[] = [
  {
    slug: "cum-laude-stis-2025",
    title: "Graduated with Cum Laude Distinction (GPA: 3.88 / 4.00)",
    award: "Cum Laude",
    tier: "academic",
    event: "Graduation of Politeknik Statistika STIS",
    issuer: "Politeknik Statistika STIS (Badan Pusat Statistik)",
    date: "2025",
    year: 2025,
    category: "academic",
    level: "Institutional",
    associatedWith: "Politeknik Statistika STIS",
    description:
      "Graduated 5th in D-IV Computational Statistics (Information Systems specialization) with Cum Laude honors (3.88 / 4.00 GPA) at Politeknik Statistika STIS.",
    tags: ["Academic Honors", "Rank 5", "Cum Laude", "GPA 3.88", "Information Systems", "Computational Statistics"],
  },
  {
    slug: "optk-2022-esport",
    title: "Gold Medalist in E-Sports — Olimpiade Perguruan Tinggi Kedinasan (OPTK)",
    award: "1st Place / Gold Medal",
    tier: "gold",
    event: "Olimpiade Perguruan Tinggi Kedinasan (OPTK) 2022",
    issuer: "Forum Mahasiswa Kedinasan Indonesia (FMKI)",
    date: "2022",
    year: 2022,
    category: "esports",
    level: "Inter-Collegiate",
    associatedWith: "Politeknik Statistika STIS",
    description:
      "Represented Politeknik Statistika STIS and achieved 1st Place (Gold Medal) alongside the STIS team in the E-Sports division at the national civil service colleges olympiad (OPTK 2022) hosted by PKN STAN.",
    tags: ["E-Sports", "OPTK 2022", "Gold Medal", "Politeknik Statistika STIS", "PKN STAN"],
  },
  {
    slug: "unisco-bronze-medal-2020",
    title: "Bronze Medal in Unity Science and Social Competition (UNISCO)",
    award: "Bronze Medal",
    tier: "bronze",
    event: "Unity Science And Social Competition (UNISCO)",
    issuer: "Jals Media",
    date: "Dec 2020",
    year: 2020,
    category: "competition",
    level: "National",
    associatedWith: "SMAN 3 Kotabumi",
    description:
      "Represented SMAN 3 Kotabumi and won the Bronze Medal in the National Chemistry Olympiad category in the Unity Science and Social Competition (UNISCO).",
    tags: ["Chemistry", "Olympiad", "Science Competition", "National"],
  },
  {
    slug: "ksn-kimia-kabupaten-2020",
    title: "1st Place - Kompetisi Sains Nasional (KSN) Kimia",
    award: "1st Place",
    tier: "gold",
    event: "Kompetisi Sains Nasional Tingkat Kabupaten (KSN-K) Bidang Kimia",
    issuer: "Kementerian Pendidikan dan Kebudayaan Republik Indonesia",
    date: "Mar 2020",
    year: 2020,
    category: "competition",
    level: "Regional",
    associatedWith: "SMAN 3 Kotabumi",
    description:
      "Awarded 1st Place (Juara 1) representing SMAN 3 Kotabumi in the Chemistry field at the official National Science Competition (KSN-K) held by the Ministry of Education and Culture.",
    tags: ["Chemistry", "KSN", "Kemendikbud", "1st Place", "Olympiad"],
  },
];

