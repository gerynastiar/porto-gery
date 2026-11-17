import React from "react";
import {
  Code,
  Database,
  Globe,
  KeyRound,
  Layers,
  LineChart,
  Network,
  Server,
  Smartphone,
  Terminal,
  Workflow,
  Cpu,
  GitBranch,
  ShieldCheck,
  Binary,
  BarChart3,
  Map,
  Zap,
  PenTool,
  Boxes,
  Radio,
  FileCode,
} from "lucide-react";

type IconProps = {
  className?: string;
  size?: number;
};

/**
 * High-quality vector brand marks for technologies across the portfolio.
 * Standardized on 24x24 viewBox.
 */
export function TechIcon({
  name,
  className = "size-5",
  size = 20,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const n = name.toLowerCase().trim();

  // TypeScript
  if (n === "typescript" || n === "ts") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M1.5 0h21A1.5 1.5 0 0 1 24 1.5v21a1.5 1.5 0 0 1-1.5 1.5h-21A1.5 1.5 0 0 1 0 22.5v-21A1.5 1.5 0 0 1 1.5 0zm10.74 13.43h-2.9v6.52H6.96v-6.52H4.07v-2.38h8.17v2.38zm5.55 1.95c.78.43 1.5.76 2.16.99.66.23 1.25.35 1.76.35.6 0 1.05-.12 1.34-.36.29-.24.44-.57.44-.99 0-.3-.08-.55-.24-.75-.16-.2-.41-.38-.75-.54-.34-.16-.9-.35-1.68-.58-.94-.28-1.66-.57-2.16-.87-.5-.3-.88-.67-1.14-1.1-.26-.43-.39-.98-.39-1.65 0-.75.18-1.4.54-1.95.36-.55.88-.97 1.56-1.26.68-.29 1.52-.44 2.52-.44.75 0 1.47.1 2.16.3.69.2 1.31.5 1.86.9l-1.05 2.1c-.5-.33-1-.58-1.5-.75-.5-.17-1-.26-1.5-.26-.55 0-.97.11-1.26.33-.29.22-.44.52-.44.9 0 .28.08.51.24.69.16.18.42.34.78.48.36.14.94.33 1.74.57.94.28 1.66.58 2.16.9.5.32.88.71 1.14 1.17.26.46.39 1.05.39 1.77 0 .8-.19 1.48-.57 2.04-.38.56-.93.99-1.65 1.29-.72.3-1.61.45-2.67.45-.96 0-1.89-.14-2.79-.42-.9-.28-1.68-.7-2.34-1.26l1.2-2.13z" />
      </svg>
    );
  }

  // JavaScript
  if (n === "javascript" || n === "js") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.017-.888-1.798-2.68-2.507-.63-.248-1.285-.504-1.57-.79-.228-.228-.31-.497-.31-.777 0-.58.435-.994 1.117-.994.662 0 1.056.289 1.346.807l1.967-1.222c-.62-.973-1.572-1.49-3.23-1.49-2.07 0-3.416 1.222-3.416 2.919 0 1.159.662 2.008 1.967 2.546.724.31 1.428.559 1.739.869.29.29.414.62.414 1.035 0 .766-.642 1.242-1.636 1.242-1.077 0-1.78-.538-2.194-1.387l-2.008 1.18c.642 1.387 1.946 2.174 4.14 2.174 2.443 0 3.892-1.325 3.892-3.178l-.537-.421zm-8.818.104c-.31-.207-.6-.248-.89-.248-.683 0-1.138.414-1.138 1.387v3.913H8.814v-9.12h2.37v1.49c.538-1.035 1.408-1.677 2.712-1.677.62 0 1.035.104 1.346.228l-.518 2.226-.508-.199z" />
      </svg>
    );
  }

  // Python
  if (n === "python") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.006 2.75h5.813v.825H3.9S0 5.78 0 11.897c0 6.116 3.413 5.9 3.413 5.9h2.04v-2.875s-.11-3.413 3.356-3.413h5.788v-.85H8.81V7.994s.013-2.613 2.625-2.613h6.638S22.04 5.38 22.04 11.9c0 6.518-2.625 6.012-2.625 6.012h-1.425v-2.862s.11-3.413-3.356-3.413H8.846v.85h5.788v2.663s-.013 2.612-2.625 2.612H5.37S1.41 17.762 1.41 11.644c0-6.118 3.413-5.9 3.413-5.9H6.86V2.87S6.75-.544 10.216-.544h1.698zm-2.775 1.7c.563 0 1.013.45 1.013 1.013a1.01 1.01 0 0 1-1.013 1.012 1.01 1.01 0 0 1-1.013-1.012c0-.563.45-1.013 1.013-1.013zm5.722 17.2c-.563 0-1.013-.45-1.013-1.013 0-.563.45-1.012 1.013-1.012.562 0 1.012.45 1.012 1.012 0 .563-.45 1.013-1.012 1.013z" />
      </svg>
    );
  }

  // R Language
  if (n === "r") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.8 14.5h-2.1l-1.9-3.2H8.3v3.2H6.2V7.5h4.2c2.4 0 3.8 1.2 3.8 3.1 0 1.4-.8 2.4-2.1 2.8l2.4 3.9zm-2-5.4c1.1 0 1.8-.5 1.8-1.4 0-.8-.7-1.3-1.8-1.3H8.3v2.7h1.5z" />
      </svg>
    );
  }

  // Java
  if (n === "java") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M8.85 16.84c-1.3-.06-2.5-.5-3.3-1.2.66.1 1.4.14 2.16.14 2.7 0 4.8-.8 5.75-2.07.45-.6.6-1.3.4-2.05-.2-.75-.8-1.5-1.7-2.15l-.65-.45.45-.5c.85-.9 1.25-1.95 1.15-3.05-.1-1.1-.8-2.15-1.9-2.9l-.7-.45.5-.6c.9-1.1 1.2-2.3.9-3.4C11.55.3 10.3-.2 8.7.05L7.4.3l.8.9c1 .95 1.45 2.05 1.2 3.1-.2 1.05-.95 2.1-2.15 2.9l-.7.45.5.6c.9 1.1 1.3 2.3 1.1 3.4-.2 1.1-1 2.2-2.3 3.05l-.75.5.55.6c1.2 1.3 1.6 2.7 1.2 4.1-.3 1.3-1.4 2.5-3.1 3.25l-.95.4 1.05.15c2.15.3 4.4-.1 6.35-1.15.55-.3.9-.7 1.05-1.15.15-.45.05-.9-.3-1.25-.45-.45-1.25-.7-2.35-.75zM4 22c3.5 1 8 1 12 0 1.5-.35 2.5-1 2.5-1.8s-1-1.45-2.5-1.8c-4-.95-8.5-.95-12 0C2.5 18.75 1.5 19.4 1.5 20.2s1 1.45 2.5 1.8z" />
      </svg>
    );
  }

  // PHP
  if (n === "php") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM7.2 15.5l.8-4.5H9c1.3 0 2.2.6 2 1.8-.2 1.4-1.3 2.7-2.8 2.7H7.2zm4.3-1.3c.1-.8.7-1.4 1.5-1.4h.8l-.5 2.8h-.8c-.6 0-.9-.4-1-.9v-.5zm3.7 1.3l.8-4.5h1c1.3 0 2.2.6 2 1.8-.2 1.4-1.3 2.7-2.8 2.7h-1zm-6.2-2.5h.7c.6 0 1-.4 1.1-.9.1-.6-.2-.9-.8-.9h-.6l-.4 1.8zm8 0h.7c.6 0 1-.4 1.1-.9.1-.6-.2-.9-.8-.9h-.6l-.4 1.8z" />
      </svg>
    );
  }

  // Bash / Shell
  if (n === "bash" || n === "shell" || n.includes("bash")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    );
  }

  // React
  if (n === "react") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden>
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(0 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="1.75" fill="currentColor" />
      </svg>
    );
  }

  // Next.js
  if (n === "next.js" || n === "nextjs") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.836 17.653l-5.694-7.46v7.46H10.5V6.347h1.642l5.694 7.46V6.347h1.642v11.306h-1.642z" />
      </svg>
    );
  }

  // Vue
  if (n === "vue" || n === "vue.js") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 15.5l7.5-13h-4L12 8.5 8.5 2.5h-4l7.5 13zm7.5-13h4.5L12 21.5 0 2.5h4.5L12 15.5l7.5-13z" />
      </svg>
    );
  }

  // Tailwind CSS
  if (n.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    );
  }

  // Leaflet / GIS UI
  if (n.includes("leaflet")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12.001 2c-5.5 0-9.8 4.2-9.8 9.5 0 6.6 9.8 10.5 9.8 10.5s9.8-3.9 9.8-10.5c0-5.3-4.3-9.5-9.8-9.5zm0 13c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z" />
      </svg>
    );
  }

  // Node.js
  if (n === "node.js" || n === "node") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 2.25L2.6 7.7v10.9L12 24.05l9.4-5.45V7.7L12 2.25zm0 2.3l7.4 4.3v8.6l-7.4 4.3-7.4-4.3V8.85l7.4-4.3z" />
      </svg>
    );
  }

  // FastAPI
  if (n === "fastapi") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.92 18.577V12.75H7.747L13.84 5.423v5.827h3.333L11.08 18.577z" />
      </svg>
    );
  }

  // Laravel
  if (n === "laravel") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M22.5 5.25L13.5.75c-.94-.47-2.06-.47-3 0L1.5 5.25c-.94.47-1.5 1.45-1.5 2.5v9.5c0 1.05.56 2.03 1.5 2.5l9 4.5c.94.47 2.06.47 3 0l9-4.5c.94-.47 1.5-1.45 1.5-2.5v-9.5c0-1.05-.56-2.03-1.5-2.5zM12 3.1l7.6 3.8-3.1 1.55-7.6-3.8L12 3.1zm-1.5 16.8L3 16V8.9l7.5 3.75v7.25zm1.5-8.95L4.4 7.15l3.1-1.55 7.6 3.8-3.1 1.55zm9 5.05l-7.5 3.75v-7.25l7.5-3.75V16z" />
      </svg>
    );
  }

  // Spring Boot
  if (n.includes("spring")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M21.7 8.35c-.45-.6-1.15-.95-1.9-.95h-2.1c-.2-1.7-1.1-3.25-2.5-4.2-1.5-1-3.3-1.3-5-.8-2.3.7-4.1 2.5-4.8 4.8-.5 1.7-.2 3.5.8 5 1 1.4 2.5 2.3 4.2 2.5v2.1c0 .75.35 1.45.95 1.9.6.45 1.35.6 2.1.4 2.8-.75 4.95-2.9 5.7-5.7.2-.75.05-1.5-.45-2.1l2.1-2.1c.4-.4.5-1 .3-1.5-.2-.5-.7-.8-1.2-.8zm-8.8 6.55c-2.3 0-4.2-1.9-4.2-4.2s1.9-4.2 4.2-4.2 4.2 1.9 4.2 4.2-1.9 4.2-4.2 4.2z" />
      </svg>
    );
  }

  // WebSockets
  if (n.includes("websocket") || n === "sockets") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        <polyline points="13 13 16 16 13 19" />
        <polyline points="11 11 8 8 11 5" />
      </svg>
    );
  }

  // RAG & LLMs / AI
  if (n.includes("rag") || n.includes("llm") || n.includes("ai") || n.includes("gpt")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
        <circle cx="12" cy="12" r="3.5" fill="currentColor" fillOpacity={0.25} />
      </svg>
    );
  }

  // PostgreSQL
  if (n.includes("postgres")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16.5v-1.6c1.65-.2 3-1.6 3-3.4 0-1.9-1.5-3.5-3.5-3.5H11v8.5H9v-11h4c3.03 0 5.5 2.47 5.5 5.5 0 2.61-1.82 4.8-4.28 5.37L15 18.5h-2z" />
      </svg>
    );
  }

  // MySQL
  if (n === "mysql") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L3 21l3.39-1.97C7.93 20.26 9.88 21 12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 13.5v-7h2v7h-2zm3.5-2.5v-4.5h2v4.5h-2z" />
      </svg>
    );
  }

  // Redis
  if (n === "redis") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M2.5 7.5L12 3l9.5 4.5v9L12 21l-9.5-4.5v-9zm9.5 2L5 6.8v6.4l7 2.8 7-2.8V6.8L12 9.5z" />
      </svg>
    );
  }

  // Prisma
  if (n === "prisma") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12.6 1.4a1 1 0 0 0-1.2 0L2.8 8.1a1 1 0 0 0-.4.8v10.2a1 1 0 0 0 .5.9l8.6 4.9a1 1 0 0 0 1 0l8.6-4.9a1 1 0 0 0 .5-.9V8.9a1 1 0 0 0-.4-.8L12.6 1.4zm-.6 2.3l6.4 5-6.4 3.7-6.4-3.7 6.4-5z" />
      </svg>
    );
  }

  // Vector DB / Chroma
  if (n.includes("vector") || n.includes("chroma")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    );
  }

  // SQLite
  if (n === "sqlite") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4zm0 2c4.42 0 8 1.34 8 2s-3.58 2-8 2-8-1.34-8-2 3.58-2 8-2zm0 6c4.42 0 8 1.34 8 2v1.5c-1.8 1.1-4.7 1.8-8 1.8s-6.2-.7-8-1.8V12c0-.66 3.58-2 8-2zm0 6c4.42 0 8 1.34 8 2v1.5c-1.8 1.1-4.7 1.8-8 1.8s-6.2-.7-8-1.8V18c0-.66 3.58-2 8-2z" />
      </svg>
    );
  }

  // Apache Spark
  if (n.includes("spark")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 0l2.5 8.5L23 11l-7 4.5L18 24l-6-5-6 5 2-8.5L1 11l8.5-2.5L12 0z" />
      </svg>
    );
  }

  // Pandas
  if (n === "pandas") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H9v-6h2v6zm4 0h-2v-9h2v9z" />
      </svg>
    );
  }

  // GeoPandas
  if (n.includes("geopandas")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
        <polygon points="12 6 16 14 8 14" fill="currentColor" fillOpacity={0.3} />
      </svg>
    );
  }

  // Scikit-Learn
  if (n.includes("scikit") || n === "sklearn") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden>
        <circle cx="6" cy="6" r="3" fill="currentColor" />
        <circle cx="18" cy="18" r="3" fill="currentColor" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="9" y1="6" x2="15" y2="6" strokeDasharray="2 2" />
        <line x1="6" y1="9" x2="18" y2="15" />
      </svg>
    );
  }

  // Docker
  if (n === "docker") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185zm0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186zm-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186zm-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186zm5.893 2.715h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185zm-2.929 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.184.186v1.888c0 .102.083.185.185.185zm-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.184.186v1.888c0 .102.083.185.185.185zm-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.186v1.888c0 .102.084.185.186.185zM23.953 11.53c-.31-.564-.863-.984-1.57-1.194-.282-.083-.79-.115-1.282-.115a4.28 4.28 0 00-2.316.673c-.092.057-.184.116-.275.18-.39.277-.73.618-1.007 1.007H.186a.186.186 0 00-.186.186c0 1.22.25 2.4.743 3.486a9.426 9.426 0 003.11 3.865 12.35 12.35 0 005.65 2.158c.84.11 1.7.165 2.56.165 2.65 0 5.18-.54 7.4-1.6 2.05-.98 3.65-2.52 4.49-4.59.39-.96.6-2.02.6-3.11a4.8 4.8 0 00-.6-1.26z" />
      </svg>
    );
  }

  // Linux
  if (n === "linux") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 2a4 4 0 0 0-4 4c0 1.5.8 2.8 2 3.5V11a2 2 0 0 0-2 2v2a4 4 0 0 0 8 0v-2a2 2 0 0 0-2-2V9.5c1.2-.7 2-2 2-3.5a4 4 0 0 0-4-4zm-6 13a4 4 0 0 0-2 3.5V20a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5a4 4 0 0 0-2-3.5H6z" />
      </svg>
    );
  }

  // Git
  if (n === "git") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M23.546 10.93L13.067.452a1.5 1.5 0 0 0-2.126 0L8.808 2.585l2.678 2.678a2.124 2.124 0 0 1 2.684 2.684l2.58 2.58a2.124 2.124 0 1 1-1.06 1.06l-2.434-2.435a2.124 2.124 0 0 1-2.09-.544L8.52 13.256a2.124 2.124 0 1 1-1.06-1.06l2.635-2.635a2.124 2.124 0 0 1 .533-2.079L7.962 4.814 1.454 11.322a1.5 1.5 0 0 0 0 2.125l10.479 10.48a1.5 1.5 0 0 0 2.125 0l9.488-9.488a1.5 1.5 0 0 0 0-2.509z" />
      </svg>
    );
  }

  // GitHub
  if (n === "github") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
      </svg>
    );
  }

  // Nginx
  if (n === "nginx") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 0L1.5 6.1v11.8L12 24l10.5-6.1V6.1L12 0zm-3.5 17.5H6.2V6.5h2.3l7 11h-2.3l-4.7-7.4v7.4zm9.3 0h-2.3V6.5h2.3v11z" />
      </svg>
    );
  }

  // Vercel
  if (n === "vercel") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 1L24 22H0L12 1z" />
      </svg>
    );
  }

  // Postman
  if (n === "postman") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.8 14.2l-2.9-1.7-.9 1.5-1.5-.9 2.5-4.2 4.1 2.4-1.3 2.9zm-4.7-6.9c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5z" />
      </svg>
    );
  }

  // Figma
  if (n === "figma") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M12 12a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm-4-4a4 4 0 1 0 4 4V4H8a4 4 0 0 0 0 4zm0 8a4 4 0 1 0 4 4v-4H8a4 4 0 0 0 0 4zm8-4a4 4 0 1 0-4-4v4h4zm-4 4a4 4 0 0 1-4-4h4v4z" />
      </svg>
    );
  }

  // HTML5
  if (n.includes("html")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm16.5 6.5H6.3l.4 4h10.5l-.6 6.5-4.6 1.3-4.6-1.3-.3-3.2h2.5l.2 1.6 2.2.6 2.2-.6.3-2.5H6.9l-.8-8.5h12l-.1 2z" />
      </svg>
    );
  }

  // CSS3
  if (n.includes("css")) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm15.8 6.5H6.7l.3 3.5h10l-.7 7.5-4.3 1.2-4.3-1.2-.3-3.5H9.9l.2 1.8 1.9.5 1.9-.5.2-2.3H6.9l-.8-8.5h11.3l-.1 1.5z" />
      </svg>
    );
  }

  // Automation
  if (n.includes("automation")) {
    return <Zap size={size} className={className} />;
  }

  // Geospatial
  if (n.includes("geospatial") || n.includes("gis") || n.includes("map")) {
    return <Globe size={size} className={className} />;
  }

  // Data Visualization
  if (n.includes("visualization")) {
    return <BarChart3 size={size} className={className} />;
  }

  // Data Quality
  if (n.includes("quality")) {
    return <ShieldCheck size={size} className={className} />;
  }

  // UI/UX Design
  if (n.includes("ui/ux")) {
    return <PenTool size={size} className={className} />;
  }

  // SQL / Relational
  if (n === "sql" || n.includes("sql")) {
    return <Database size={size} className={className} />;
  }

  // APIs / REST
  if (n.includes("api") || n.includes("rest")) {
    return <Network size={size} className={className} />;
  }

  // Auth & RBAC
  if (n.includes("auth") || n.includes("rbac")) {
    return <KeyRound size={size} className={className} />;
  }

  // ETL / Data pipelines / Distributed
  if (n.includes("etl") || n.includes("pipeline") || n.includes("workflow") || n.includes("processing")) {
    return <Workflow size={size} className={className} />;
  }

  // Responsive / Layout
  if (n.includes("responsive") || n.includes("design")) {
    return <Smartphone size={size} className={className} />;
  }

  // Default fallback
  return <Code size={size} className={className} />;
}
