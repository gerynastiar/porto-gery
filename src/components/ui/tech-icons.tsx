import React from "react";
import {
  Code,
  Database,
  Globe,
  KeyRound,
  Network,
  Smartphone,
  Workflow,
  ShieldCheck,
  BarChart3,
  Zap,
  PenTool,
  Boxes,
  BrainCircuit,
  Layers,
  MapPinned,
  Cable,
  Share2,
  MonitorCheck,
  Siren,
  Terminal,
  FileCode,
  Cloud,
  CloudCog,
  ScanSearch,
  Waypoints,
  Scale,
  Gauge,
  Router,
  Lock,
  Flame,
  Activity,
  Radar,
} from "lucide-react";
import {
  siTypescript, siJavascript, siPython, siR,  siPhp, siGnubash,
  siReact, siNextdotjs, siVuedotjs, siTailwindcss, siLeaflet, siNodedotjs,
  siFastapi, siLaravel, siSpringboot, siPostgresql, siMysql, siRedis,
  siPrisma, siSqlite, siApachespark, siPandas, siGeopandas, siScikitlearn,
  siDocker, siLinux, siGit, siGithub, siNginx, siVercel, siPostman, siFigma,
  siHtml5, siCss, siFortinet, siPaloaltonetworks, siAnsible, siUbiquiti, siPfsense, siWireguard, siOpenvpn, siCloudflare, siProxmox, siCisco, siMikrotik, siApachehadoop, siApachekafka, siApachehive, siApacheairflow, siMongodb, siKalilinux, siWireshark, siBurpsuite, siMetasploit, siOwasp, siFramer, siShadcnui, siMapbox, siNestjs, siSupabase, siNumpy, siGithubactions, siSocketdotio, siOpenapiinitiative, siJsonwebtokens,
} from "simple-icons";

/** Real brand marks from the `simple-icons` library, keyed by skill name. */
const BRAND: Record<string, { path: string }> = {
  typescript: siTypescript,
  javascript: siJavascript,
  python: siPython,
  r: siR,
  php: siPhp,
  bash: siGnubash,
  react: siReact,
  "next.js": siNextdotjs,
  nextjs: siNextdotjs,
  vue: siVuedotjs,
  "tailwind css": siTailwindcss,
  leaflet: siLeaflet,
  "node.js": siNodedotjs,
  fastapi: siFastapi,
  laravel: siLaravel,
  "spring boot": siSpringboot,
  postgresql: siPostgresql,
  mysql: siMysql,
  redis: siRedis,
  prisma: siPrisma,
  sqlite: siSqlite,
  "apache spark": siApachespark,
  pandas: siPandas,
  geopandas: siGeopandas,
  "scikit-learn": siScikitlearn,
  docker: siDocker,
  linux: siLinux,
  git: siGit,
  github: siGithub,
  nginx: siNginx,
  vercel: siVercel,
  postman: siPostman,
  figma: siFigma,
  html5: siHtml5,
  css3: siCss,
  websockets: siSocketdotio,
  "rest apis": siOpenapiinitiative,
  "auth & rbac": siJsonwebtokens,
  "framer motion": siFramer,
  fortinet: siFortinet,
  "palo alto": siPaloaltonetworks,
  ansible: siAnsible,
  ubiquiti: siUbiquiti,
  pfsense: siPfsense,
  wireguard: siWireguard,
  openvpn: siOpenvpn,
  cloudflare: siCloudflare,
  proxmox: siProxmox,
  cisco: siCisco,
  mikrotik: siMikrotik,
  "apache hadoop": siApachehadoop,
  "apache kafka": siApachekafka,
  "apache hive": siApachehive,
  "apache airflow": siApacheairflow,
  mongodb: siMongodb,
  "kali linux": siKalilinux,
  wireshark: siWireshark,
  "burp suite": siBurpsuite,
  metasploit: siMetasploit,
  owasp: siOwasp,
  "shadcn/ui": siShadcnui,
  mapbox: siMapbox,
  nestjs: siNestjs,
  supabase: siSupabase,
  numpy: siNumpy,
  "github actions": siGithubactions,
};

/** Brand logos via simple-icons; generic concepts via lucide-react. */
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
  // Java: official coffee-cup mark in brand colors (devicon, MIT) - not in simple-icons
  if (n === "java") {
    return (
      <svg viewBox="0 0 128 128" width={size} height={size} className={className} aria-hidden>
        <path fill="currentColor" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z" />
        <path fill="currentColor" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z" />
        <path fill="currentColor" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z" />
        <path fill="currentColor" d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z" />
        <path fill="currentColor" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z" />
      </svg>
    );
  }
  const brand = BRAND[n];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
        <path d={brand.path} />
      </svg>
    );
  }

  if (n === "postgis") return <MapPinned size={size} className={className} />;
  if (n === "oauth 2.0") return <KeyRound size={size} className={className} />;
  if (n === "dns management") return <Globe size={size} className={className} />;
  if (n === "nmap") return <Radar size={size} className={className} />;
  if (n === "stream processing") return <Activity size={size} className={className} />;
  if (n === "tcp/ip") return <Network size={size} className={className} />;
  if (n === "routing & switching") return <Router size={size} className={className} />;
  if (n === "vpn") return <Lock size={size} className={className} />;
  if (n === "firewall") return <Flame size={size} className={className} />;
  if (n === "subnetting & vlan") return <Waypoints size={size} className={className} />;
  if (n === "load balancing") return <Scale size={size} className={className} />;
  if (n === "network monitoring") return <Gauge size={size} className={className} />;
  if (n === "cisco packet tracer") return <Cable size={size} className={className} />;
  if (n === "gns3") return <Share2 size={size} className={className} />;
  if (n === "eve-ng") return <Boxes size={size} className={className} />;
  if (n === "zabbix") return <MonitorCheck size={size} className={className} />;
  if (n === "prtg") return <Gauge size={size} className={className} />;
  if (n === "nagios") return <Siren size={size} className={className} />;
  if (n === "tcpdump") return <Terminal size={size} className={className} />;
  if (n === "netmiko") return <FileCode size={size} className={className} />;
  if (n === "aws vpc") return <Cloud size={size} className={className} />;
  if (n === "azure virtual network") return <CloudCog size={size} className={className} />;
  if (n === "angry ip scanner") return <ScanSearch size={size} className={className} />;
  if (n === "sql") return <Database size={size} className={className} />;
  if (n === "vector db") return <Boxes size={size} className={className} />;
  if (n === "rag & llms") return <BrainCircuit size={size} className={className} />;
  if (n === "big data processing") return <Layers size={size} className={className} />;
  if (n === "etl pipelines") return <Workflow size={size} className={className} />;
  if (n === "responsive design") return <Smartphone size={size} className={className} />;
  if (n === "ui/ux design") return <PenTool size={size} className={className} />;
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












