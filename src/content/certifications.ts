/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CERTIFICATIONS & COURSES
 *
 *  Professional credentials, verified certifications, specialization tracks,
 *  and completed technical coursework.
 *
 *  Add or edit entries below. Set `credentialUrl` to link directly to your
 *  certificate or verification badge (Credly, Coursera, vendor portal, etc.).
 *  If `isPrivate: true`, visitors will see that you hold the verified credential,
 *  while keeping the certificate document private (available upon request).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type CredentialType = "certification" | "course" | "specialization";

export const credentialTypeLabel: Record<CredentialType, string> = {
  certification: "Certification",
  course: "Course",
  specialization: "Specialization",
};

export type CompetencyUnit = {
  code: string;
  title: string;
};

export type Credential = {
  slug: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string | null;
  type: CredentialType;
  credentialId?: string;
  credentialUrl?: string;
  schemeNumber?: string;
  testCenter?: string;
  assessor?: string;
  candidateName?: string;
  competencyUnits?: CompetencyUnit[];
  skills: string[];
  description: string;
  highlight?: string;
  isPrivate?: boolean;
  privateNote?: string;
  placeholder?: boolean;
};

export const credentials: Credential[] = [
  {
    slug: "cds-certified-data-scientist",
    title: "Certified Data Scientist (CDS)",
    issuer: "BNSP / LSP (Politeknik Statistika STIS Assessment Center)",
    issueDate: "2025",
    type: "certification",
    credentialId: "LSP2510383",
    schemeNumber: "010607",
    testCenter: "Politeknik Statistika STIS",
    assessor: "Dr. Eng. Arie Wahyu Wijayanto, SST., MT.",
    candidateName: "GERY NASTIAR",
    highlight: "BNSP Certified · Scheme 010607",
    description:
      "National Professional Certification for Certified Data Scientist (CDS) assessed under SKKNI standards. Demonstrates comprehensive mastery across 11 core competencies: formulating business & technical objectives, data auditing & validation, cleansing, feature construction, ML model architecture, evaluation, and model review governance.",
    skills: [
      "Data Science Lifecycle",
      "Business & Technical Objectives",
      "Data Validation & Cleaning",
      "Feature Construction",
      "Machine Learning Modeling",
      "Model Evaluation & Review",
    ],
    competencyUnits: [
      { code: "J.62DMI00.001.1", title: "Determine Business Objectives" },
      { code: "J.62DMI00.002.1", title: "Determine Technical Data Science Objectives" },
      { code: "J.62DMI00.005.1", title: "Review & Audit Data" },
      { code: "J.62DMI00.006.1", title: "Validate Data" },
      { code: "J.62DMI00.007.1", title: "Determine Data Objects" },
      { code: "J.62DMI00.008.1", title: "Cleanse Data" },
      { code: "J.62DMI00.009.1", title: "Construct Data & Features" },
      { code: "J.62DMI00.012.1", title: "Build Model Scenarios" },
      { code: "J.62DMI00.013.1", title: "Build Models" },
      { code: "J.62DMI00.014.1", title: "Evaluate Modeling Results" },
      { code: "J.62DMI00.015.1", title: "Conduct Model Review Process" },
    ],
    isPrivate: true,
    privateNote: "Certificate earned & verified · Available upon request",
    placeholder: false,
  },
  {
    slug: "ahli-k3-umum",
    title: "Ahli K3 Umum (General OHS Specialist)",
    issuer: "BNSP / LSP K3 Nasional (PT. Mutiara Mutu Sertifikasi)",
    issueDate: "2026",
    type: "certification",
    schemeNumber: "SKM/2037/00013/2/2021/1",
    testCenter: "PT. Mutiara Mutu Sertifikasi",
    assessor: "Bayu Suryo Aji",
    candidateName: "GERY NASTIAR",
    highlight: "BNSP Certified · Scheme SKM/2037/00013/2/2021/1",
    description:
      "National Professional Certification for General Occupational Safety and Health Specialist (Ahli K3 Umum) assessed under SKKNI standards. Demonstrates comprehensive mastery across 13 core OHS competencies spanning four occupational domains: K3 risk control & occupational health (HIRADC/IBPR, hazard measurement, PPE management), emergency response & workplace first aid (P3K), K3 documentation, communication & work permit/LOTO governance, and workplace accident investigation & regulatory compliance evaluation. Applied to IT, software, data, and server-room environments, it helps strengthen electrical and ESD safety, workstation ergonomics, LOTO controls, and incident readiness for engineering teams.",
    skills: [
      "Occupational Safety & Health (K3)",
      "HIRADC / IBPR Risk Management",
      "Workplace Hazard Measurement",
      "PPE & Occupational Health",
      "Emergency Response & First Aid (P3K)",
      "Work Permit & LOTO",
      "SMK3 Documentation & Compliance",
      "Accident Investigation",
    ],
    competencyUnits: [
      { code: "M.71KKK01.001.1", title: "Design Workplace OHS Risk Control Strategies" },
      { code: "M.71KKK01.002.1", title: "Design Emergency Response Systems" },
      { code: "M.71KKK01.003.1", title: "Conduct OHS Communication" },
      { code: "M.71KKK01.004.1", title: "Supervise Work Permit Implementation" },
      { code: "M.71KKK01.005.1", title: "Measure Workplace Hazard Factors" },
      { code: "M.71KKK01.006.1", title: "Manage Workplace First Aid (P3K)" },
      { code: "M.71KKK01.007.1", title: "Manage Emergency Response Actions" },
      { code: "M.71KKK01.008.1", title: "Manage Personal Protective Equipment (PPE) at Workplace" },
      { code: "M.71KKK01.009.1", title: "Implement Occupational Health Service Programs" },
      { code: "M.71KKK01.010.1", title: "Manage OHS Documentation Systems" },
      { code: "M.71KKK01.011.1", title: "Implement OHS Risk Management" },
      { code: "M.71KKK01.012.1", title: "Evaluate Compliance with OHS Requirements & Procedures" },
      { code: "M.71KKK01.013.1", title: "Conduct Workplace Accident Investigations" },
    ],
    isPrivate: true,
    privateNote: "Certificate earned & verified · Available upon request",
    placeholder: false,
  },
  {
    slug: "big-data-analysis-ais-specialization",
    title: "Big Data Analysis: Automatic Identification System",
    issuer: "UN Global Platform / UN-CEBD (CSO Ireland & NHH)",
    issueDate: "2025",
    type: "specialization",
    highlight: "Specialization Track (3 Courses)",
    description:
      "A comprehensive specialization track on leveraging vessel Automatic Identification System (AIS) telemetry for official statistics and spatial big data engineering, jointly offered by the UN Global Platform, UN-CEBD, Central Statistics Office (CSO) of Ireland, and the Norwegian School of Economics (NHH). The specialization integrates three core areas: foundational telemetry data pipelines for national statistics, vessel berthing and port calls calculation via Uber H3 spatial indexing and SMBM, and bottom-up maritime greenhouse gas (GHG) emission estimation based on the IMO Fourth GHG Study methodology.",
    skills: [
      "AIS Big Data Telemetry",
      "Uber H3 Spatial Indexing",
      "Port Calls Calculation (SMBM)",
      "Maritime GHG Emissions Modeling",
      "IMO 4th GHG Framework",
      "Official Statistics & Data Pipelines",
      "Python & Spatial SQL",
    ],
    isPrivate: true,
    privateNote: "Certificate earned & verified · Available upon request",
    placeholder: false,
  },
  {
    slug: "small-area-estimation-methods-r",
    title: "Global Training on Disaggregated Estimates Using Small Area Estimation Methods in R",
    issuer: "UN Statistics Division (UNSD), UN ECLAC & UNFPA",
    issueDate: "2026",
    type: "course",
    highlight: "UNSD / ECLAC / UNFPA Global Training",
    description:
      "In this global specialized program jointly organized by the UN Statistics Division (UNSD), UN ECLAC, and UNFPA, I mastered small area estimation (SAE) methodologies in R to produce reliable disaggregated official statistics for the UN 2030 Agenda and Leave No One Behind (LNOB) initiative. I explored direct estimation and indirect area-level models (Fay-Herriot EBLUP), unit-level models (BHF and ELL methods), Empirical Best/Bayes Predictors under nested-error models, and Hierarchical Bayes GLMMs. I also gained practical expertise using the R emdi library for spatial mapping, poverty indicator estimation, and deploying experimental SAE models into official statistical production.",
    skills: [
      "Small Area Estimation (SAE)",
      "R Programming",
      "Fay-Herriot Model",
      "EBLUP & Empirical Bayes",
      "Hierarchical Bayes (GLMM)",
      "emdi R Package",
      "Disaggregated Statistics",
      "SDGs & LNOB",
    ],
    isPrivate: true,
    privateNote: "Certificate earned & verified · Available upon request",
    placeholder: false,
  },
  {
    slug: "environmental-sdg-indicators",
    title: "Environmental SDG Indicators",
    issuer: "UNEP, UNSIAP & UNITAR",
    issueDate: "2026",
    type: "course",
    highlight: "UNEP / UNSIAP / UNITAR",
    description:
      "In this specialized 10-module e-learning program developed by UNEP, UNSIAP, and UNITAR, I studied the statistical methodologies for measuring and monitoring the environmental dimension of the Sustainable Development Goals (SDGs). I explored how to compile and integrate environment statistics with established statistical frameworks, specifically the Framework for the Development of Environment Statistics (FDES) and the System of Environmental-Economic Accounting (SEEA). I examined measurement methodologies across all 25 SDG indicators under UNEP custodianship, encompassing ocean health, freshwater resources, waste management, material flow accounting, sustainable consumption and production (SCP), and evidence-based environmental policy analysis for National Statistical Offices (NSOs).",
    skills: [
      "Environmental Statistics",
      "SDG Indicators (UNEP)",
      "SEEA Framework",
      "FDES Framework",
      "Material Flow Accounts",
      "Ocean & Water Monitoring",
      "Official Statistics",
      "Evidence-Based Policy",
    ],
    isPrivate: true,
    privateNote: "Certificate earned & verified · Available upon request",
    placeholder: false,
  },
  {
    slug: "alternative-data-sources-cpi",
    title: "Alternative Data Sources for Consumer Price Indices (CPI)",
    issuer: "UN-CEBD Task Team on Scanner Data & UNSD",
    issueDate: "2025",
    type: "course",
    highlight: "UN Big Data Task Team Curriculum",
    description:
      "In this e-learning training developed by the UN Task Team on Scanner Data under the UN Committee of Experts on Big Data (UN-CEBD), I explored modern methodologies for integrating alternative data sources into the compilation of Consumer Price Indices (CPI). I learned practical pipelines for acquiring, ingesting, and preprocessing high-frequency point-of-sale scanner data, automated web-scraped price observations, and administrative transaction records. I studied algorithmic item classification under COICOP standards, price filtering, outlier treatment, and multilateral index aggregation methods designed to modernize price statistics within National Statistical Systems.",
    skills: [
      "Scanner Data",
      "Web Scraping for Prices",
      "Consumer Price Index (CPI)",
      "Alternative Data Sources (ADS)",
      "COICOP Classification",
      "Multilateral Price Indices",
      "Official Statistics",
    ],
    isPrivate: true,
    privateNote: "Certificate earned & verified · Available upon request",
    placeholder: false,
  },
  {
    slug: "what-is-ais-data",
    title: "What is AIS Data",
    issuer: "UN Global Platform / UN-CEBD",
    issueDate: "2024",
    type: "course",
    highlight: "UN Big Data Curriculum",
    description:
      "In this course, I developed a strong foundational understanding of Automatic Identification System (AIS) vessel telemetry and how it can be systematically integrated into official statistical production at a National Statistical Organisation (NSO). I learned how global AIS data streams are collected and structured, explored acquisition strategies, and examined both the analytical opportunities and engineering hurdles of turning high-frequency positional pings into robust statistical outputs.",
    skills: [
      "AIS Data",
      "Official Statistics",
      "Big Data for NSOs",
      "Maritime Informatics",
      "Vessel Telemetry",
    ],
    isPrivate: true,
    privateNote: "Certificate earned & verified · Available upon request",
    placeholder: false,
  },
  {
    slug: "calculating-port-calls-using-ais-data",
    title: "Calculating Port Calls Using AIS Data",
    issuer: "Central Statistics Office (CSO) of Ireland / UN Global Platform",
    issueDate: "2025",
    type: "course",
    highlight: "CSO Ireland / UNGP",
    description:
      "In this course developed by Ireland's Central Statistics Office (CSO), I dove deep into computing economic trade and maritime activity indicators from raw ship trajectories. I learned how to handle massive geospatial datasets using Uber's H3 discrete global grid system, optimize and reduce big data volumes, and implement the Stationary Marine Broadcast Method (SMBM) to accurately detect vessel berthing events and calculate national port calls.",
    skills: [
      "H3 Spatial Indexing",
      "Stationary Marine Broadcast Method (SMBM)",
      "Port Calls Calculation",
      "Spatial Big Data",
      "Python & SQL",
    ],
    isPrivate: true,
    privateNote: "Certificate earned & verified · Available upon request",
    placeholder: false,
  },
  {
    slug: "estimating-shipping-greenhouse-gases-using-ais-data",
    title: "Estimating Shipping Greenhouse Gases using AIS Data",
    issuer: "Norwegian School of Economics (NHH) / UN Global Platform",
    issueDate: "2025",
    type: "course",
    highlight: "NHH / IMO 4th GHG Framework",
    description:
      "In this course developed by the Norwegian School of Economics (NHH), I learned how to quantify shipping emissions from granular AIS vessel movement data. I studied the methodologies from the IMO Fourth Greenhouse Gas Study, formulated algorithms calculating instantaneous vessel power demands and fuel consumption, and mastered bottom-up estimation pipelines for maritime greenhouse gas emissions.",
    skills: [
      "Maritime Emissions Modeling",
      "IMO 4th GHG Study",
      "Fuel Consumption Estimation",
      "Vessel Engineering Algorithms",
      "Environmental Analytics",
    ],
    isPrivate: true,
    privateNote: "Certificate earned & verified · Available upon request",
    placeholder: false,
  },
];
