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
      "Ranked 5th in the graduating class of the D-IV Computational Statistics program (Information Systems specialization), at Politeknik Statistika STIS, with Cum Laude honors and a GPA of 3.88/4.00.",
    tags: ["Academic Honors", "Rank 5", "Cum Laude", "GPA 3.88", "Information Systems", "Computational Statistics"],
  },
  {
    slug: "inka-tournament-esports-2022",
    title: "1st & 2nd Place: INKA Tournament Mobile Legends E-Sports",
    award: "1st & 2nd Place",
    tier: "gold",
    event: "INKA Tournament 2022 (E-Sport)",
    issuer: "HIMKA ITS, Departemen Kimia FSAD, Institut Teknologi Sepuluh Nopember",
    date: "Aug 2022",
    year: 2022,
    category: "esports",
    level: "National",
    associatedWith: "Politeknik Statistika STIS",
    description:
      "Achieved both 1st Place and 2nd Place simultaneously in the E-Sport competitive tournament hosted by HIMKA ITS, Departemen Kimia FSAD, Institut Teknologi Sepuluh Nopember (ITS Surabaya).",
    tags: ["E-Sports", "Mobile Legends", "Juara 1 & 2", "ITS Surabaya", "HIMKA ITS", "MLBB"],
  },
  {
    slug: "optk-2022-esport",
    title: "Gold Medalist in E-Sports: Olimpiade Perguruan Tinggi Kedinasan (OPTK)",
    award: "Gold Medal",
    tier: "gold",
    event: "Olimpiade Perguruan Tinggi Kedinasan (OPTK) 2022",
    issuer: "Forum Mahasiswa Kedinasan Indonesia (FMKI)",
    date: "2022",
    year: 2022,
    category: "esports",
    level: "National",
    associatedWith: "Politeknik Statistika STIS",
    description:
      "Represented Politeknik Statistika STIS and achieved 1st Place (Gold Medal) alongside the STIS team in the E-Sports division at the Olimpiade Perguruan Tinggi Kedinasan (OPTK 2022) hosted by PKN STAN.",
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
      "Awarded 1st Place representing SMAN 3 Kotabumi in the Chemistry field at the official National Science Competition (KSN-K) held by the Ministry of Education and Culture.",
    tags: ["Chemistry", "KSN", "Kemendikbud", "1st Place", "Olympiad"],
  },
];

