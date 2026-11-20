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
  siTypescript, siJavascript, siPython, siR, siOpenjdk, siPhp, siGnubash,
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
  java: siOpenjdk,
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









