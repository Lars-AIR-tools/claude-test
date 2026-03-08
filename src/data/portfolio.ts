export const siteConfig = {
  name: "Alex Cipher",
  title: "Software Engineer & Cybersecurity Expert",
  description:
    "Full-stack developer and penetration tester building secure, high-performance applications.",
  roles: [
    "Software Engineer",
    "Cybersecurity Expert",
    "Penetration Tester",
    "Full-Stack Developer",
  ],
  email: "alex@example.com",
  location: "San Francisco, CA",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    hackthebox: "https://hackthebox.com",
    tryhackme: "https://tryhackme.com",
  },
};

export const aboutData = {
  bio: `I'm a software engineer with 8+ years of experience building scalable web applications
and a deep passion for cybersecurity. I bridge the gap between development and security,
ensuring every line of code is both performant and resilient against threats.

My work spans full-stack development, cloud architecture, and offensive security testing.
I believe the best software is built with security as a first-class citizen, not an afterthought.`,
  stats: [
    { label: "Years Experience", value: 8 },
    { label: "Projects Completed", value: 50 },
    { label: "Certifications", value: 6 },
    { label: "Vulnerabilities Found", value: 200 },
  ],
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export const skillsData = {
  engineering: [
    { name: "TypeScript", level: 95, category: "Languages" },
    { name: "Python", level: 90, category: "Languages" },
    { name: "Rust", level: 75, category: "Languages" },
    { name: "Go", level: 80, category: "Languages" },
    { name: "React / Next.js", level: 95, category: "Frameworks" },
    { name: "Node.js", level: 90, category: "Frameworks" },
    { name: "Django", level: 80, category: "Frameworks" },
    { name: "PostgreSQL", level: 85, category: "Databases" },
    { name: "Redis", level: 80, category: "Databases" },
    { name: "MongoDB", level: 75, category: "Databases" },
    { name: "AWS", level: 90, category: "Cloud/DevOps" },
    { name: "Docker / K8s", level: 85, category: "Cloud/DevOps" },
    { name: "Terraform", level: 80, category: "Cloud/DevOps" },
    { name: "CI/CD", level: 90, category: "Cloud/DevOps" },
  ] satisfies Skill[],
  security: [
    { name: "Penetration Testing", level: 90, category: "Offensive" },
    { name: "Web App Security", level: 95, category: "Offensive" },
    { name: "Network Security", level: 85, category: "Offensive" },
    { name: "Reverse Engineering", level: 70, category: "Offensive" },
    { name: "Burp Suite", level: 95, category: "Tools" },
    { name: "Metasploit", level: 85, category: "Tools" },
    { name: "Wireshark", level: 80, category: "Tools" },
    { name: "Nmap / Nessus", level: 90, category: "Tools" },
    { name: "SIEM / SOC", level: 75, category: "Defensive" },
    { name: "Incident Response", level: 80, category: "Defensive" },
    { name: "Threat Modeling", level: 85, category: "Defensive" },
    { name: "Security Auditing", level: 90, category: "Defensive" },
  ] satisfies Skill[],
};

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  category: "software" | "security" | "opensource";
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
};

export const projectsData: Project[] = [
  {
    id: "securevault",
    title: "SecureVault",
    description:
      "End-to-end encrypted password manager with zero-knowledge architecture.",
    longDescription:
      "Built a fully encrypted password manager using AES-256-GCM with Argon2id key derivation. Features include biometric unlock, secure sharing, and breach monitoring integration.",
    tags: ["TypeScript", "React", "Node.js", "Cryptography", "PostgreSQL"],
    category: "software",
    image: "/projects/securevault.svg",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "threatmap",
    title: "ThreatMap",
    description:
      "Real-time cyber threat visualization dashboard with global attack mapping.",
    longDescription:
      "Interactive dashboard visualizing live cyber threats across the globe. Ingests threat intelligence feeds, correlates indicators, and renders attack patterns on a 3D globe.",
    tags: ["Python", "Three.js", "WebSocket", "ElasticSearch", "D3.js"],
    category: "security",
    image: "/projects/threatmap.svg",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "shellguard",
    title: "ShellGuard",
    description:
      "Open-source WAF rule engine with ML-based anomaly detection.",
    longDescription:
      "A web application firewall that uses machine learning to detect zero-day attacks. Features adaptive rule generation, real-time traffic analysis, and automated incident response.",
    tags: ["Rust", "Python", "TensorFlow", "Docker", "Redis"],
    category: "opensource",
    image: "/projects/shellguard.svg",
    githubUrl: "#",
    featured: false,
  },
  {
    id: "cloudfortress",
    title: "CloudFortress",
    description:
      "Multi-cloud security posture management platform.",
    longDescription:
      "Automated security assessment tool for AWS, GCP, and Azure. Scans for misconfigurations, compliance violations, and generates remediation playbooks.",
    tags: ["Go", "Terraform", "AWS", "GCP", "React"],
    category: "security",
    image: "/projects/cloudfortress.svg",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: "devflow",
    title: "DevFlow",
    description:
      "Developer productivity platform with AI-powered code review.",
    longDescription:
      "A CI/CD platform that integrates AI-powered static analysis, automated security scanning, and intelligent code review suggestions into the development workflow.",
    tags: ["TypeScript", "Next.js", "OpenAI", "GitHub API", "PostgreSQL"],
    category: "software",
    image: "/projects/devflow.svg",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "netprobe",
    title: "NetProbe",
    description:
      "Network reconnaissance toolkit for authorized penetration testing.",
    longDescription:
      "Comprehensive network scanning and enumeration toolkit designed for authorized security assessments. Features automated service discovery, vulnerability correlation, and report generation.",
    tags: ["Python", "Nmap", "Scapy", "Docker", "FastAPI"],
    category: "opensource",
    image: "/projects/netprobe.svg",
    githubUrl: "#",
    featured: false,
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  achievements: string[];
  logo?: string;
};

export const experienceData: Experience[] = [
  {
    company: "CyberShield Inc.",
    role: "Senior Security Engineer",
    period: "2022 — Present",
    achievements: [
      "Led red team engagements for Fortune 500 clients, identifying critical vulnerabilities",
      "Architected zero-trust network security framework adopted company-wide",
      "Reduced mean time to detect (MTTD) by 60% through SIEM optimization",
      "Mentored team of 5 junior security analysts",
    ],
  },
  {
    company: "TechForge Labs",
    role: "Full-Stack Developer & Security Lead",
    period: "2020 — 2022",
    achievements: [
      "Built microservices platform handling 10M+ daily requests",
      "Implemented DevSecOps pipeline reducing security findings by 80%",
      "Led migration from monolith to event-driven architecture",
      "Established security champions program across engineering org",
    ],
  },
  {
    company: "DataStream Solutions",
    role: "Software Engineer",
    period: "2018 — 2020",
    achievements: [
      "Developed real-time analytics dashboard serving 50k+ users",
      "Optimized database queries reducing p99 latency by 40%",
      "Built automated testing framework with 95% code coverage",
      "Contributed to open-source security tooling used by 1000+ developers",
    ],
  },
  {
    company: "StartupX",
    role: "Junior Developer",
    period: "2016 — 2018",
    achievements: [
      "Built MVP for fintech product from scratch using React and Node.js",
      "Implemented OAuth 2.0 + MFA authentication system",
      "Automated deployment pipeline reducing release cycles from days to hours",
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  year: number;
  badge: string;
  verifyUrl?: string;
};

export const certificationsData: Certification[] = [
  {
    name: "OSCP",
    issuer: "Offensive Security",
    year: 2023,
    badge: "🔴",
    verifyUrl: "#",
  },
  {
    name: "AWS Solutions Architect Pro",
    issuer: "Amazon Web Services",
    year: 2023,
    badge: "☁️",
    verifyUrl: "#",
  },
  {
    name: "CEH",
    issuer: "EC-Council",
    year: 2022,
    badge: "🛡️",
    verifyUrl: "#",
  },
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    year: 2021,
    badge: "🔒",
    verifyUrl: "#",
  },
  {
    name: "CKA",
    issuer: "CNCF",
    year: 2022,
    badge: "⚙️",
    verifyUrl: "#",
  },
  {
    name: "GPEN",
    issuer: "GIAC / SANS",
    year: 2024,
    badge: "🎯",
    verifyUrl: "#",
  },
];

export type BlogPost = {
  title: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  date: string;
  slug: string;
};

export const blogData: BlogPost[] = [
  {
    title: "Breaking Down a Real-World SQL Injection Chain",
    excerpt:
      "A walkthrough of discovering and exploiting a multi-step SQL injection vulnerability during a recent pentest engagement.",
    tags: ["Web Security", "SQL Injection", "Penetration Testing"],
    readTime: "8 min read",
    date: "2024-12-15",
    slug: "sql-injection-chain",
  },
  {
    title: "Building Zero-Trust Architecture from Scratch",
    excerpt:
      "How we migrated from a traditional perimeter-based security model to a fully zero-trust architecture.",
    tags: ["Architecture", "Zero Trust", "Cloud Security"],
    readTime: "12 min read",
    date: "2024-11-20",
    slug: "zero-trust-architecture",
  },
  {
    title: "Rust for Security Tools: A Practical Guide",
    excerpt:
      "Why Rust is becoming the go-to language for security tooling and how to get started building your own.",
    tags: ["Rust", "Security Tools", "Programming"],
    readTime: "10 min read",
    date: "2024-10-08",
    slug: "rust-security-tools",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certs" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];
