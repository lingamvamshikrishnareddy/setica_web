/**
 * Centralized Setica Catalog & Brand Configuration
 * ------------------------------------------------
 * Rename any flagship model, chip/GPU, SaaS app, consumer app, or domain
 * setting here and the updates propagate across every page.
 */

export const SITE_CONFIG = {
  name: "Setica",
  legalName: "Setica Technologies",
  url: "https://setica.in",
  email: "hello@setica.in",
  tagline: "Full-stack frontier intelligence — from custom silicon to consumer & enterprise AI.",
  description:
    "Setica builds frontier AI models, custom AI chips and GPU superclusters, developer APIs, enterprise SaaS software, and consumer AI applications.",
  announcement: {
    badge: "NEW",
    text: "Introducing Setica Nexus 2 & SC-1000 Silicon — 3.4x faster reasoning at half the compute cost.",
    href: "/models",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Models",
    href: "/models",
    description: "Frontier reasoning, coding, and multimodal foundation models.",
  },
  {
    label: "Compute",
    href: "/compute",
    description: "Custom AI chips, GPU clusters, and exascale serving fabric.",
  },
  {
    label: "Platform",
    href: "/platform",
    description: "Unified inference API, agent SDK, fine-tuning, and evals.",
  },
  {
    label: "Products",
    href: "/products",
    description: "Enterprise SaaS suites and consumer AI applications.",
  },
  {
    label: "Research",
    href: "/research",
    description: "Technical reports, benchmarks, and safety alignment.",
  },
  {
    label: "Company",
    href: "/company",
    description: "Mission, full-stack roadmap, newsroom, and careers.",
  },
];

export interface AIModel {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  summary: string;
  contextWindow: string;
  latency: string;
  modalities: string[];
  accent: string;
  highlights: string[];
  benchmarks: { label: string; score: string }[];
}

export const AI_MODELS: AIModel[] = [
  {
    id: "nexus-2",
    name: "Setica Nexus 2",
    badge: "Flagship",
    tagline: "Frontier multimodal reasoning & long-horizon agency",
    summary:
      "Our most capable foundation model engineered for complex scientific reasoning, multi-step planning, and enterprise-grade reliability across text, code, vision, and audio.",
    contextWindow: "2M tokens",
    latency: "First token < 380ms",
    modalities: ["Text", "Vision", "Audio", "Code"],
    accent: "from-sky-400 via-indigo-400 to-violet-400",
    highlights: [
      "Adaptive test-time compute for verifiable deep reasoning",
      "Native 2M-token cross-modal memory with near-zero needle decay",
      "Built-in tool calling and structured JSON reliability",
    ],
    benchmarks: [
      { label: "Frontier Reasoning (GPQA Diamond)", score: "84.6%" },
      { label: "Agentic Coding (SWE-bench Verified)", score: "72.4%" },
      { label: "Multimodal Understanding (MMMU)", score: "81.9%" },
    ],
  },
  {
    id: "nexus-2-flash",
    name: "Setica Nexus 2 Flash",
    badge: "High Throughput",
    tagline: "Sub-100ms intelligence built for real-time scale",
    summary:
      "Distilled on Setica SC-1000 silicon for ultra-low-latency streaming, high-volume SaaS workflows, and real-time voice and consumer experiences.",
    contextWindow: "1M tokens",
    latency: "First token < 95ms",
    modalities: ["Text", "Vision", "Streaming Audio"],
    accent: "from-cyan-400 to-blue-500",
    highlights: [
      "Over 420 tokens/sec sustained output per stream",
      "70% lower inference cost for production SaaS workloads",
      "Drop-in API compatibility with Nexus 2",
    ],
    benchmarks: [
      { label: "Throughput (SC-1000 Fabric)", score: "420 tok/s" },
      { label: "Instruction Following (IFEval)", score: "93.1%" },
      { label: "Multilingual MMLU", score: "86.4%" },
    ],
  },
  {
    id: "setica-code-1",
    name: "Setica Code 1",
    badge: "Developer",
    tagline: "Autonomous repository-scale software engineering",
    summary:
      "Purpose-trained on full software lifecycles—architectural planning, multi-file refactoring, test generation, vulnerability auditing, and CI debugging.",
    contextWindow: "512K tokens",
    latency: "First token < 180ms",
    modalities: ["Code", "Terminal", "Diffs"],
    accent: "from-emerald-400 to-cyan-400",
    highlights: [
      "Understands entire monorepos and cross-service dependency graphs",
      "Sandboxed execution verification before proposing patches",
      "Native support for 40+ programming languages and IaC",
    ],
    benchmarks: [
      { label: "HumanEval+", score: "95.2%" },
      { label: "Repo Refactoring Accuracy", score: "89.7%" },
      { label: "Security Patch Precision", score: "91.4%" },
    ],
  },
  {
    id: "setica-vision-audio",
    name: "Setica Omni Perception",
    badge: "Multimodal",
    tagline: "Real-time video, spatial, and ultra-natural voice synthesis",
    summary:
      "Unified sensory foundation model powering live video understanding, screen-aware agents, and expressive low-latency speech-to-speech interaction.",
    contextWindow: "256K tokens",
    latency: "Audio turn < 210ms",
    modalities: ["Video", "Audio", "Spatial", "Image"],
    accent: "from-violet-400 to-fuchsia-400",
    highlights: [
      "60fps frame stream comprehension with temporal grounding",
      "Duplex conversational speech with natural prosody",
      "Photorealistic diagram, UI, and asset generation",
    ],
    benchmarks: [
      { label: "Live Audio Latency", score: "210ms" },
      { label: "Video Temporal QA", score: "83.8%" },
      { label: "Document OCR Precision", score: "98.4%" },
    ],
  },
];

export interface SiliconHardware {
  id: string;
  name: string;
  category: "Custom AI Chip" | "GPU Cluster" | "Serving Fabric";
  tagline: string;
  specs: { label: string; value: string }[];
  description: string;
}

export const SILICON_STACK: SiliconHardware[] = [
  {
    id: "sc-1000",
    name: "Setica SC-1000 Accelerator",
    category: "Custom AI Chip",
    tagline: "Purpose-built 3nm tensor silicon engineered for transformer & state-space workloads",
    description:
      "Co-designed with our model architecture team, SC-1000 eliminates memory-wall bottlenecks with stacked HBM3e and native FP8/FP4 systolic pipelines.",
    specs: [
      { label: "Dense FP8 Compute", value: "4.8 PFLOPS" },
      { label: "Memory Capacity", value: "288 GB HBM3e" },
      { label: "Memory Bandwidth", value: "9.6 TB/s" },
      { label: "Interconnect", value: "1.8 TB/s Optical Link" },
    ],
  },
  {
    id: "gpu-pod",
    name: "Setica Pod X64 Cluster",
    category: "GPU Cluster",
    tagline: "Liquid-cooled exascale GPU & XPU racks for frontier pre-training",
    description:
      "Modular data-center superpods combining high-density GPU compute nodes, non-blocking optical fabric, and closed-loop direct-to-chip liquid cooling.",
    specs: [
      { label: "Cluster Scale", value: "65,536 Accelerators" },
      { label: "Bisection Bandwidth", value: "51.2 Tbps / Rack" },
      { label: "PUE Efficiency", value: "1.08 Liquid-Cooled" },
      { label: "Fabric Topology", value: "3D Torus + RoCEv2" },
    ],
  },
  {
    id: "inference-fabric",
    name: "Setica Inference Fabric",
    category: "Serving Fabric",
    tagline: "Speculative decoding & disaggregated KV-cache serving at global edge",
    description:
      "Software-defined compute scheduler splitting prefill and decode pools across heterogeneous GPU and SC-1000 nodes for deterministic p99 latency.",
    specs: [
      { label: "Global Regions", value: "18 Edge PoPs" },
      { label: "KV-Cache Hit Rate", value: "94.5%" },
      { label: "SLA Uptime", value: "99.99%" },
      { label: "Zero-Data Retention", value: "SOC2 / ISO27001" },
    ],
  },
];

export interface ProductItem {
  id: string;
  name: string;
  kind: "SaaS App" | "Consumer App" | "Developer Product";
  status: "Available" | "Public Beta" | "Early Access";
  tagline: string;
  description: string;
  features: string[];
  ctaLabel: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "setica-workspace",
    name: "Setica Workspace",
    kind: "SaaS App",
    status: "Available",
    tagline: "Autonomous enterprise knowledge, docs & workflow copilot",
    description:
      "Unifies company wikis, tickets, spreadsheets, and codebases with grounded citations, role-based access control, and automated multi-app actions.",
    features: [
      "Zero-training guarantee on enterprise tenant data",
      "120+ native connectors (Slack, Jira, GitHub, Drive, Postgres)",
      "Custom agent workflows with human-in-the-loop approvals",
    ],
    ctaLabel: "Request Enterprise Demo",
  },
  {
    id: "setica-ops",
    name: "Setica Ops Cloud",
    kind: "SaaS App",
    status: "Public Beta",
    tagline: "AI-native observability, incident triage & FinOps automation",
    description:
      "Continuously correlates logs, traces, deploys, and cloud spend—identifying root causes in seconds and drafting verified remediation PRs.",
    features: [
      "Automated root-cause RCA across Kubernetes & serverless",
      "Real-time GPU & cloud cost anomaly detection",
      "SOC2-compliant audit trail for every agent action",
    ],
    ctaLabel: "Explore Setica Ops",
  },
  {
    id: "setica-forge",
    name: "Setica Forge",
    kind: "SaaS App",
    status: "Available",
    tagline: "Enterprise fine-tuning, evals & model governance suite",
    description:
      "Train domain-adapted models on private datasets with automated red-teaming, hallucination scoring, and one-click deployment to dedicated GPU pods.",
    features: [
      "LoRA, full-weight RLHF, and distillation pipelines",
      "Automated benchmark & regression evaluation suites",
      "Dedicated VPC & on-premise deployment options",
    ],
    ctaLabel: "Open Forge Studio",
  },
  {
    id: "setica-assistant",
    name: "Setica Assistant",
    kind: "Consumer App",
    status: "Available",
    tagline: "Your everyday multimodal AI companion on Web, iOS & Android",
    description:
      "Ask anything, reason through complex problems, analyze documents and images, and collaborate in real-time voice—powered by Nexus 2.",
    features: [
      "Instant voice mode with live camera & screen awareness",
      "Deep Research mode with verified web citations",
      "Personal memory controls you can inspect or clear anytime",
    ],
    ctaLabel: "Launch Assistant",
  },
  {
    id: "setica-canvas",
    name: "Setica Canvas",
    kind: "Consumer App",
    status: "Public Beta",
    tagline: "Interactive creation studio for writing, code & visual prototypes",
    description:
      "A side-by-side workspace where ideas turn into living documents, interactive web apps, diagrams, and clean code in real time.",
    features: [
      "Live preview for React, HTML, charts, and technical docs",
      "Inline precision edits without regenerating the whole file",
      "One-click shareable links and exports",
    ],
    ctaLabel: "Try Canvas",
  },
  {
    id: "setica-search",
    name: "Setica Search",
    kind: "Consumer App",
    status: "Early Access",
    tagline: "Real-time grounded synthesis instead of ten blue links",
    description:
      "Delivers structured answers, comparative tables, live data, and primary sources in under a second—built for engineers, researchers, and everyday curiosity.",
    features: [
      "Inline verifiable citations for every factual claim",
      "Code, academic paper, and live market filters",
      "Ad-free experience built for clarity",
    ],
    ctaLabel: "Join Early Access",
  },
];

export interface ResearchPaper {
  id: string;
  date: string;
  topic: "Reasoning" | "Silicon & Systems" | "Safety & Alignment" | "Multimodal";
  title: string;
  abstract: string;
  readTime: string;
}

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "nexus-2-report",
    date: "Nov 2026",
    topic: "Reasoning",
    title: "Setica Nexus 2: Scaling Test-Time Verification Across 2M Context Windows",
    abstract:
      "Technical report detailing adaptive compute allocation during inference, sparse attention routing, and our evaluation methodology across math, code, and scientific reasoning.",
    readTime: "18 min read",
  },
  {
    id: "sc-1000-architecture",
    date: "Oct 2026",
    topic: "Silicon & Systems",
    title: "Co-Designing SC-1000: Breaking the Memory Bandwidth Wall in Disaggregated Serving",
    abstract:
      "How native FP4/FP8 systolic arrays and optical chip-to-chip interconnects deliver 3.4x higher tokens-per-watt compared to general-purpose clusters.",
    readTime: "14 min read",
  },
  {
    id: "constitutional-oversight",
    date: "Sep 2026",
    topic: "Safety & Alignment",
    title: "Deterministic Guardrails for Long-Horizon Autonomous Agents",
    abstract:
      "Introducing formal capability sandboxing, mechanistic interpretability probes, and continuous red-teaming for enterprise tool-calling deployments.",
    readTime: "12 min read",
  },
  {
    id: "omni-streaming",
    date: "Aug 2026",
    topic: "Multimodal",
    title: "Unified Tokenization for Sub-210ms Duplex Audio & 60fps Video Streams",
    abstract:
      "A single causal transformer backbone processing interleaved acoustic, visual, and text tokens without separate modality adapters.",
    readTime: "10 min read",
  },
];

export interface NewsPost {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  href: string;
}

export const NEWS_POSTS: NewsPost[] = [
  {
    id: "nexus-2-launch",
    date: "Nov 18, 2026",
    category: "Release",
    title: "Introducing Setica Nexus 2 and Nexus 2 Flash",
    excerpt:
      "Our next-generation frontier models arrive across Setica Assistant, Workspace SaaS, and the Developer API with 2M-token context.",
    href: "/models",
  },
  {
    id: "sc-1000-silicon",
    date: "Oct 29, 2026",
    category: "Infrastructure",
    title: "Unveiling Setica SC-1000 Silicon and Pod X64 GPU Clusters",
    excerpt:
      "Bringing custom 3nm AI accelerators online to power low-latency global inference and next-generation foundation training.",
    href: "/compute",
  },
  {
    id: "enterprise-saas-suite",
    date: "Sep 14, 2026",
    category: "Enterprise",
    title: "Setica Workspace & Ops Cloud reach general availability",
    excerpt:
      "Helping engineering and operations teams automate workflows with zero-data-retention guarantees and SOC2 compliance.",
    href: "/products",
  },
];

export const STACK_LAYERS = [
  {
    step: "01",
    title: "Custom Silicon & GPUs",
    subtitle: "SC-1000 Chips · Pod X64 Clusters",
    detail:
      "Purpose-built 3nm tensor accelerators and liquid-cooled GPU fabrics engineered for maximum tokens-per-watt.",
    href: "/compute",
  },
  {
    step: "02",
    title: "Frontier AI Models",
    subtitle: "Nexus 2 · Flash · Code 1 · Omni",
    detail:
      "Multimodal foundation models trained natively on our own compute stack with verifiable reasoning and alignment.",
    href: "/models",
  },
  {
    step: "03",
    title: "Developer Platform",
    subtitle: "Unified API · Agents SDK · Forge",
    detail:
      "Production-grade APIs, streaming tool calls, fine-tuning pipelines, and global edge serving.",
    href: "/platform",
  },
  {
    step: "04",
    title: "SaaS & Consumer Apps",
    subtitle: "Workspace · Ops · Assistant · Canvas",
    detail:
      "End-user and enterprise software bringing frontier intelligence directly into daily work and creativity.",
    href: "/products",
  },
];
