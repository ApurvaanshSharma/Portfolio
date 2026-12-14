/**
 * Single source of truth for everything the site says.
 * Every fact here comes from the résumé (public/resume) or, where marked,
 * from the public GitHub profile. Edit this file to update the site.
 */

export const profile = {
  name: "Apurvaansh Sharma",
  firstName: "Apurvaansh",
  lastName: "Sharma",
  headline: "Cybersecurity engineer in training",
  intro:
    "I build checkpoints for systems that act on their own: a runtime guard for AI agents, a model that tells honeypots from real hosts, a network drawn so a breach stays small.",
  focus:
    "B.Tech CSE in Cyber Security & Digital Forensics at UPES. Working across AI-agent security, threat detection and network defense.",
  summary:
    "Cybersecurity undergraduate building AI-agent runtime security and ML-based honeypot detection systems in Python, with a Cisco virtual internship in hybrid-cloud segmentation and a first-author paper presented at ICACSDF 2026.",
  email: "apurvaanshsharma@gmail.com",
  linkedin: "https://www.linkedin.com/in/apurvaansh-sharma",
  github: "https://github.com/ApurvaanshSharma",
  resume: "/resume/Apurvaansh-Sharma-Resume.pdf",
  city: "Dehradun",
  timeZone: "Asia/Kolkata",
  status: [
    { label: "Studying", value: "UPES, class of 2027" },
    { label: "ISC2 CC", value: "training done, exam pending" },
  ],
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

/* ------------------------------------------------------------------ */
/*  Work                                                               */
/* ------------------------------------------------------------------ */

export type Metric = { value: string; label: string };
export type Link = { label: string; href: string };

export type CaseStudy = {
  slug: "agentshield-x" | "honeyshield" | "blast-radius";
  title: string;
  subtitle: string;
  context: string;
  date?: string;
  oneLiner: string;
  problem: string;
  approach: string;
  role: string;
  stack: string[];
  metrics: Metric[];
  metricsNote?: string;
  details: string[];
  links: Link[];
  linkNote?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "agentshield-x",
    title: "AgentShield-X",
    subtitle: "Evidence-aware runtime security framework for autonomous AI agents",
    context: "Project",
    date: "Oct – Nov 2026",
    oneLiner: "A checkpoint every AI-agent tool call has to pass before it runs.",
    problem:
      "Autonomous AI agents act through tools: they read files, call APIs and run commands. If an agent is manipulated, for example through prompt injection, the damage happens at the moment a tool call executes. That moment is what AgentShield-X watches.",
    approach:
      "A runtime layer that intercepts each tool call and decides what happens next, using contextual authorization, attack correlation across the session's history, risk-based enforcement, human approval for risky actions, and a tamper-evident audit record of every decision.",
    role: "Built it from the interception layer to the evaluation and the Docker Compose packaging.",
    stack: ["Python", "FastAPI", "React", "Docker Compose"],
    metrics: [
      { value: "32/32", label: "scripted attacks detected" },
      { value: "26/32", label: "harmful objectives prevented" },
      { value: "87.5%", label: "benign tasks completed" },
      { value: "219.8 ms", label: "mean security overhead" },
    ],
    metricsNote:
      "Evaluated on 48 synthetic scenarios (32 attack, 16 benign). Overhead measured in a separate 1,000-call benchmark.",
    details: [
      "Intercepts AI-agent tool calls and applies contextual authorization, session-history attack correlation, risk-based enforcement, human approval and tamper-evident audit records.",
      "Evaluated on 48 synthetic scenarios (32 attack, 16 benign): detected 32/32 scripted attacks, prevented 26/32 harmful objectives, completed 87.5% of benign tasks.",
      "219.8 ms mean security overhead, measured in a separate 1,000-call benchmark.",
      "Packaged for local Docker Compose deployment and verified on a second Windows machine.",
    ],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/ApurvaanshSharma/AgentShield-X-Evidence-aware-runtime-security-for-autonomous-AI-agents",
      },
    ],
  },
  {
    slug: "honeyshield",
    title: "HoneyShield",
    subtitle: "ML-based honeypot detection system",
    context: "Project and first-author paper",
    date: "May 2026",
    oneLiner: "A model that looks at a network session and asks: is this host real, or a trap?",
    problem:
      "Honeypots such as Cowrie imitate real SSH servers so defenders can watch attackers. Learning what gives a honeypot away is useful for detecting them and for building ones that are harder to spot.",
    approach:
      "Fourteen network-flow and behavioral features engineered from Cowrie SSH honeypot logs, PCAP traces and synthetic data, forming a 4,000-sample labeled dataset. Random Forest, Logistic Regression and Decision Tree were compared with stratified 5-fold cross-validation, and the best model is served through a Flask REST API with a real-time monitoring dashboard.",
    role: "Feature engineering, dataset, model comparison, and the Flask API and dashboard. First author of the paper that came out of it.",
    stack: ["Python", "Scapy", "scikit-learn", "Flask", "Cowrie"],
    metrics: [
      { value: "84.56%", label: "test accuracy, Random Forest" },
      { value: "93.45%", label: "ROC-AUC" },
      { value: "~10 ms", label: "average inference latency" },
      { value: "4,000", label: "labeled samples, 14 features" },
    ],
    details: [
      "Engineered 14 network-flow and behavioral features from Cowrie SSH honeypot logs, PCAP traces and synthetic data to build a 4,000-sample labeled dataset.",
      "Compared Random Forest, Logistic Regression and Decision Tree classifiers with stratified 5-fold cross-validation; Random Forest reached 84.56% test accuracy and 93.45% ROC-AUC.",
      "Deployed via a Flask REST API (~10 ms average inference latency) with a real-time monitoring dashboard.",
      "Presented as a paper at ICACSDF 2026 (Paper ID 591), as first author; to appear in the IEEE conference proceedings.",
    ],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/ApurvaanshSharma/HoneyShield-Honeypot-Detection-tool",
      },
    ],
    linkNote: "Paper presented at ICACSDF 2026, Paper ID 591; to appear in the IEEE conference proceedings.",
  },
  {
    slug: "blast-radius",
    title: "Blast-radius-aware hybrid architecture",
    subtitle: "Datacenter and cloud design for a university",
    context: "Cisco Virtual Internship Program, Cybersecurity Track",
    date: "Jun – Aug 2026",
    oneLiner: "A university network drawn so that one compromised segment stays one compromised segment.",
    problem:
      "When campus, datacenter and cloud share one flat zone of trust, a single compromised machine can reach far more than it should. The question was how to design the whole estate so that any breach has a small, predictable blast radius.",
    approach:
      "A hybrid datacenter and cloud architecture built around AWS VPC segmentation, IAM least privilege, Zero Trust, IPsec VPN with BGP, and Transit Gateway. Backed by a 14-scenario threat model and 13 security validation tests covering segmentation, access control, SIEM monitoring and incident response.",
    role: "Internship deliverable: designed the architecture, wrote the threat model and validation tests, and built the Packet Tracer and Kubernetes prototypes.",
    stack: [
      "AWS VPC",
      "IAM",
      "Transit Gateway",
      "IPsec VPN / BGP",
      "Cisco Packet Tracer",
      "Kubernetes (Minikube, Calico)",
    ],
    metrics: [
      { value: "55", label: "page design report" },
      { value: "14", label: "threat scenarios modeled" },
      { value: "13", label: "security validation tests" },
    ],
    details: [
      "Designed a blast-radius-aware hybrid datacenter and cloud architecture for a university (55-page report) using AWS VPC segmentation, IAM least privilege, Zero Trust, IPsec VPN/BGP and Transit Gateway.",
      "Developed a 14-scenario threat model and 13 security validation tests covering segmentation, access control, SIEM monitoring and incident response.",
      "Validated the design with ACL-based campus segmentation in Cisco Packet Tracer and a Minikube/Calico prototype enforcing Kubernetes NetworkPolicies for application isolation.",
    ],
    links: [],
    linkNote: "Internship deliverable, not published.",
  },
];

/** Other public repositories (source: GitHub profile and each repo's README). */
export const archive: {
  name: string;
  href: string;
  note: string;
  stack: string;
  status?: string;
}[] = [
  {
    name: "Vantara",
    href: "https://github.com/ApurvaanshSharma/vantara",
    note: "An open-source SIEM/SOAR platform for a security operations center: log ingestion, Sigma and YARA detections mapped to MITRE ATT&CK, threat-intel enrichment and ML anomaly detection.",
    stack: "FastAPI, Next.js, PostgreSQL, OpenSearch, Docker Compose",
    status: "In progress",
  },
  {
    name: "Network Attack Simulator",
    href: "https://github.com/ApurvaanshSharma/Network-Attack-Simulator",
    note: "A sandboxed training tool that simulates seven attack types, from port scans to lateral movement, against a virtual network with a firewall and IDS. No real traffic leaves the sandbox.",
    stack: "Python, CLI and web GUI",
  },
  {
    name: "Seasonal Agriculture Performance Analysis",
    href: "https://github.com/ApurvaanshSharma/Seasonal-Agriculture-Performance-Analysis",
    note: "A notebook analysis of seasonal agriculture performance data.",
    stack: "Python, Jupyter",
  },
  {
    name: "Crime Reporting System",
    href: "https://github.com/ApurvaanshSharma/Crime-Reporting-System",
    note: "A crime reporting application written in Java.",
    stack: "Java",
  },
];

/* ------------------------------------------------------------------ */
/*  Experience timeline                                                */
/* ------------------------------------------------------------------ */

export type EntryKind = "internship" | "research" | "education" | "certification" | "project";

export type TimelineEntry = {
  when: string;
  kind: EntryKind;
  title: string;
  org?: string;
  body?: string[];
  featured?: boolean;
  href?: string;
};

export const timeline: { year: string; entries: TimelineEntry[] }[] = [
  {
    year: "2027",
    entries: [
      {
        when: "Jun 2027, expected",
        kind: "education",
        title: "Graduating, B.Tech (Hons.) Computer Science Engineering",
        org: "Cyber Security and Digital Forensics, UPES Dehradun",
      },
    ],
  },
  {
    year: "2026",
    entries: [
      {
        when: "Oct – Nov 2026",
        kind: "project",
        title: "Built AgentShield-X",
        org: "Runtime security for autonomous AI agents",
        href: "#agentshield-x",
      },
      {
        when: "11–12 Sep 2026",
        kind: "research",
        featured: true,
        title: "HoneyShield: A Machine Learning-Based Honeypot Detection System in a Network Environment",
        org: "International Conference on Advancement of Cyber Security and Digital Forensics (ICACSDF) 2026",
        body: ["First author. Presented at the conference, Paper ID 591; to appear in the IEEE conference proceedings."],
      },
      {
        when: "Aug – Sep 2026",
        kind: "internship",
        title: "Data Analytics Virtual Internship",
        org: "AICTE, Edunet Foundation and VOIS for Tech",
        body: ["Analyzed HR, agriculture and business datasets in Python and produced analytical reports."],
      },
      {
        when: "Jun – Aug 2026",
        kind: "internship",
        title: "Cisco Virtual Internship Program, Cybersecurity Track",
        org: "Cisco Networking Academy, remote",
        body: [
          "Designed a blast-radius-aware hybrid datacenter and cloud architecture for a university, documented in a 55-page report.",
          "Built a 14-scenario threat model and 13 security validation tests.",
          "Validated the design in Cisco Packet Tracer and a Minikube/Calico Kubernetes prototype.",
        ],
        href: "#blast-radius",
      },
      {
        when: "May 2026",
        kind: "project",
        title: "Built HoneyShield",
        org: "ML-based honeypot detection",
        href: "#honeyshield",
      },
      {
        when: "Apr – Jul 2026",
        kind: "certification",
        title: "ISC2 Certified in Cybersecurity (CC), self-paced training",
        org: "Training completed; certification exam pending",
      },
      {
        when: "2026",
        kind: "certification",
        title: "Cisco Networking Academy courses",
        body: [
          "Junior Cybersecurity Analyst Career Path",
          "Cybersecurity Essentials",
          "Introduction to Cybersecurity",
          "Exploring Networking with Cisco Packet Tracer",
          "Getting Started with Cisco Packet Tracer",
        ],
      },
    ],
  },
  {
    year: "2023",
    entries: [
      {
        when: "Aug 2023",
        kind: "education",
        title: "Started B.Tech (Hons.) Computer Science Engineering",
        org: "Cyber Security and Digital Forensics, University of Petroleum and Energy Studies (UPES), Dehradun",
        body: ["CGPA 7.42 / 10"],
      },
    ],
  },
  {
    year: "2022",
    entries: [
      {
        when: "2022 – 2023",
        kind: "education",
        title: "Class XII",
        org: "Carman School, Dehradun",
        body: ["83%"],
      },
    ],
  },
  {
    year: "2020",
    entries: [
      {
        when: "2020 – 2021",
        kind: "education",
        title: "Class X",
        org: "Carman School, Dehradun",
        body: ["86%"],
      },
    ],
  },
];

export const recognition = [
  { title: "Adobe University Hackathon", detail: "Reached Round 2, team of three" },
];

/* ------------------------------------------------------------------ */
/*  Skills index                                                       */
/* ------------------------------------------------------------------ */

export type SkillGroup = "security" | "tools" | "cloud" | "programming" | "dev" | "ml";
export type Ref = "agentshield-x" | "honeyshield" | "blast-radius" | "analytics";

export const skillGroups: { id: SkillGroup; label: string }[] = [
  { id: "security", label: "Security and networking" },
  { id: "tools", label: "Security tools" },
  { id: "cloud", label: "Cloud and infrastructure" },
  { id: "programming", label: "Languages and version control" },
  { id: "dev", label: "Backend and web" },
  { id: "ml", label: "Machine learning and data" },
];

export const refLabels: Record<Ref, { label: string; href: string }> = {
  "agentshield-x": { label: "AgentShield-X", href: "#agentshield-x" },
  honeyshield: { label: "HoneyShield", href: "#honeyshield" },
  "blast-radius": { label: "Cisco internship", href: "#blast-radius" },
  analytics: { label: "Data analytics internship", href: "#experience" },
};

export const skills: { term: string; qualifier?: string; group: SkillGroup; refs: Ref[] }[] = [
  { term: "Access control", qualifier: "IAM, least privilege", group: "security", refs: ["blast-radius", "agentshield-x"] },
  { term: "AWS", qualifier: "VPC, IAM, security groups; design level", group: "cloud", refs: ["blast-radius"] },
  { term: "Burp Suite", group: "tools", refs: [] },
  { term: "Cisco Packet Tracer", group: "tools", refs: ["blast-radius"] },
  { term: "Docker", qualifier: "Docker Compose", group: "cloud", refs: ["agentshield-x"] },
  { term: "FastAPI", group: "dev", refs: ["agentshield-x"] },
  { term: "Flask", group: "dev", refs: ["honeyshield"] },
  { term: "Git and GitHub", group: "programming", refs: [] },
  { term: "Honeypots", qualifier: "Cowrie", group: "security", refs: ["honeyshield"] },
  { term: "Java", group: "programming", refs: [] },
  { term: "Kubernetes NetworkPolicies", group: "cloud", refs: ["blast-radius"] },
  { term: "Linux", group: "cloud", refs: [] },
  { term: "Matplotlib", group: "ml", refs: [] },
  { term: "Network segmentation", group: "security", refs: ["blast-radius"] },
  { term: "Nmap", group: "tools", refs: [] },
  { term: "NumPy", group: "ml", refs: [] },
  { term: "pandas", group: "ml", refs: [] },
  { term: "Prompt-injection defense", group: "security", refs: ["agentshield-x"] },
  { term: "Python", group: "programming", refs: ["agentshield-x", "honeyshield", "analytics"] },
  { term: "React", group: "dev", refs: ["agentshield-x"] },
  { term: "REST APIs", group: "dev", refs: ["honeyshield"] },
  { term: "Scapy", group: "tools", refs: ["honeyshield"] },
  { term: "scikit-learn", group: "ml", refs: ["honeyshield"] },
  { term: "SQL", qualifier: "MySQL, PostgreSQL", group: "programming", refs: [] },
  { term: "Threat detection", group: "security", refs: ["agentshield-x", "honeyshield"] },
  { term: "Threat modeling", group: "security", refs: ["blast-radius"] },
  { term: "TypeScript", group: "programming", refs: [] },
  { term: "Wireshark", group: "tools", refs: [] },
  { term: "Zero Trust", group: "security", refs: ["blast-radius"] },
];
