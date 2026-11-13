/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  RESEARCH & PUBLICATIONS
 *
 *  Academic papers, conference proceedings, journal publications, and preprints.
 *  Replace sample entries with your published work or drafts.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type PublicationType = "conference" | "journal" | "preprint" | "workshop";

export const publicationTypeLabel: Record<PublicationType, string> = {
  conference: "Conference",
  journal: "Journal",
  preprint: "Preprint",
  workshop: "Workshop",
};

export type Publication = {
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  year: string;
  type: PublicationType;
  abstract: string;
  doi?: string;
  pdfUrl?: string;
  codeUrl?: string;
  bibtex?: string;
  tags: string[];
  highlight?: string;
  peerReviewed?: boolean;
};

export const publications: Publication[] = [
  {
    slug: "optimized-ais-derived-indicators-port-administrative-boundaries",
    title: "Optimized AIS-Derived Indicators through Application of Port Administrative Boundaries",
    authors: ["Gery Nastiar", "Setia Pramana", "Dewi Krismawati"],
    venue: "Jurnal Penelitian Transportasi Laut (Vol. 27, No. 2, 2025)",
    year: "2025",
    type: "journal",
    peerReviewed: true,
    highlight: "JPTL Vol. 27 No. 2",
    abstract:
      "Defining port boundaries for Automatic Identification System (AIS) data processing is challenging, since docks and berthing facilities are relatively easy to define, while anchorage zones in open waters are often less clearly delineated. This study uses administrative boundaries, known as Daerah Lingkungan Kerja Pelabuhan (Port Working Area, DLKr), to represent port areas as the Area of Interest (AoI) in AIS data processing. With DLKr, port boundaries can be clearly outlined and divided into several zones, enabling more accurate calculation of AIS-derived indicators. The research estimates port calls and port stay durations using the Stationary Marine Broadcast Method (SMBM), focusing on cargo, tanker, and passenger vessels at the Port of Tanjung Priok during 2024. The AIS-derived indicators generated with DLKr as the AoI show good performance, with an RMSE of 55.94 and a MAPE of 5.27%. In addition, the results are supported by the similarity in patterns and distribution of port call values when compared with the official maritime statistics provided by the Ministry of Transportation.",
    doi: "https://doi.org/10.25104/transla.v27i2.2429",
    pdfUrl: "https://www.researchgate.net/publication/404997374_Optimized_AIS-Derived_Indicators_through_Application_of_Port_Administrative_Boundaries",
    tags: ["AIS Data", "Maritime Transport", "Port Performance", "Spatial Analysis", "Big Data", "DLKr"],
    bibtex: `@article{nastiar2025optimized,
  title={Optimized AIS-Derived Indicators through Application of Port Administrative Boundaries},
  author={Nastiar, Gery and Pramana, Setia and Krismawati, Dewi},
  journal={Jurnal Penelitian Transportasi Laut},
  volume={27},
  number={2},
  pages={106--118},
  year={2025},
  doi={10.25104/transla.v27i2.2429}
}`,
  },
];
