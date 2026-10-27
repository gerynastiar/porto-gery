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
    slug: "stream-ingestion-latency",
    title: "Optimizing High-Throughput Stream Ingestion for Real-Time Analytics in Distributed Data Pipelines",
    authors: ["Gery Nastiar", "et al."],
    venue: "IEEE International Conference on Big Data (BigData)",
    year: "2025",
    type: "conference",
    peerReviewed: true,
    highlight: "Oral Presentation",
    abstract:
      "Modern analytics platforms require ingestion pipelines that balance low-latency delivery with high write throughput. We present an adaptive buffer partitioning strategy for stream ingestion over high-volume distributed brokers. Evaluated on production event pipelines, our approach reduced p99 tail ingestion latency by 38% under burst traffic while maintaining idempotent delivery guarantees.",
    doi: "https://doi.org/10.1109/BigData.2025.104928",
    pdfUrl: "https://arxiv.org",
    codeUrl: "https://github.com/gerynastiar",
    tags: ["Data Engineering", "Distributed Systems", "Stream Processing", "Kafka"],
    bibtex: `@inproceedings{nastiar2025optimizing,
  title={Optimizing High-Throughput Stream Ingestion for Real-Time Analytics in Distributed Data Pipelines},
  author={Nastiar, Gery and others},
  booktitle={IEEE International Conference on Big Data (BigData)},
  year={2025},
  publisher={IEEE}
}`,
  },
  {
    slug: "state-machine-microservices",
    title: "Fault-Tolerant State Machine Execution for Long-Running Asynchronous Microservices",
    authors: ["Gery Nastiar", "A. Pratama"],
    venue: "Journal of Systems and Software Architecture",
    year: "2024",
    type: "journal",
    peerReviewed: true,
    abstract:
      "Asynchronous business workflows in distributed architectures frequently encounter partial failures and state drift. We propose a lightweight checkpointing protocol combined with durable Redis state machines and transactional PostgreSQL event stores. The architecture guarantees zero duplicate side effects and instant recovery upon worker termination.",
    doi: "https://doi.org/10.1016/j.sysarc.2024.103112",
    pdfUrl: "https://arxiv.org",
    codeUrl: "https://github.com/gerynastiar",
    tags: ["Backend Architecture", "Fault Tolerance", "State Machines", "PostgreSQL"],
    bibtex: `@article{nastiar2024faulttolerant,
  title={Fault-Tolerant State Machine Execution for Long-Running Asynchronous Microservices},
  author={Nastiar, Gery and Pratama, A.},
  journal={Journal of Systems and Software Architecture},
  volume={148},
  year={2024},
  publisher={Elsevier}
}`,
  },
  {
    slug: "columnar-format-benchmark",
    title: "Benchmarking Query Performance and Compression Ratios in Modern Columnar Data Formats",
    authors: ["Gery Nastiar"],
    venue: "arXiv:2408.09124 [cs.DB]",
    year: "2024",
    type: "preprint",
    peerReviewed: false,
    abstract:
      "A systematic empirical evaluation comparing Apache Parquet, ORC, and DuckDB native storage engines across varied enterprise analytical queries. We analyse the interplay between dictionary encoding, bit-packing, and SIMD-accelerated vectorized decompression on memory-constrained compute nodes.",
    doi: "https://doi.org/10.48550/arXiv.2408.09124",
    pdfUrl: "https://arxiv.org",
    tags: ["Database Systems", "Benchmarking", "Columnar Storage", "DuckDB"],
    bibtex: `@article{nastiar2024benchmarking,
  title={Benchmarking Query Performance and Compression Ratios in Modern Columnar Data Formats},
  author={Nastiar, Gery},
  journal={arXiv preprint arXiv:2408.09124},
  year={2024}
}`,
  },
  {
    slug: "data-quality-anomaly-detection",
    title: "Automated Data Quality Validation and Schema Drift Detection in Heterogeneous Ingestion",
    authors: ["Gery Nastiar", "R. Wijaya"],
    venue: "ACM SIGMOD Workshop on Data Quality in Big Data",
    year: "2023",
    type: "workshop",
    peerReviewed: true,
    abstract:
      "Schema drift and silent semantic corruption in third-party data feeds cause catastrophic downstream pipeline failures. We develop a statistical profiling model that detects anomalous column distribution drift before data commits to primary warehouse tables.",
    doi: "https://doi.org/10.1145/sigmod.workshop.2023.44",
    tags: ["Data Quality", "ETL Pipelines", "Anomaly Detection", "Python"],
    bibtex: `@inproceedings{nastiar2023automated,
  title={Automated Data Quality Validation and Schema Drift Detection in Heterogeneous Ingestion},
  author={Nastiar, Gery and Wijaya, R.},
  booktitle={ACM SIGMOD Workshop on Data Quality in Big Data},
  year={2023}
}`,
  },
];
