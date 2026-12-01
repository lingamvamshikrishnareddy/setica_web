/**
 * Centralized Setica Catalog & Brand Configuration (AI-First Launch Core)
 * -----------------------------------------------------------------------
 * Controls site metadata, navigation, the 5 core AI modalities (Text, Image,
 * Video, Voice, Vision), silicon architecture, and AI-first launch products.
 */

export const SITE_CONFIG = {
  name: "Setica",
  legalName: "Setica Technologies",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.setica.in").replace(/\/$/, ""),
  email: "hello@setica.in",
  tagline:
    "Frontier multimodal intelligence across text, image, video, voice, and vision—backed by custom AI silicon.",
  description:
    "Setica builds frontier AI models across text, image, video, voice, and vision, unified developer APIs, and purpose-built AI accelerators.",
  keywords: [
    "Setica",
    "Setica AI",
    "Setica Technologies",
    "Setica Nexus 2",
    "Setica Imagen",
    "Setica Motion",
    "Setica Voice",
    "Setica Vision",
    "Setica API",
    "multimodal AI",
    "custom AI chips",
  ],
  sameAs: ["https://github.com/lingamvamshikrishnareddy/setica_web"],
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
    description: "Text, image, video, voice, and vision foundation models.",
  },
  {
    label: "Platform",
    href: "/platform",
    description: "Unified inference API, multimodal SDK, and fine-tuning.",
  },
  {
    label: "Products",
    href: "/products",
    description: "AI products and applications powered by Setica intelligence.",
  },
  {
    label: "Compute",
    href: "/compute",
    description: "Custom AI chips, CXL memory controllers, and edge SoCs.",
  },
  {
    label: "Research",
    href: "/research",
    description: "Technical reports, multimodal benchmarks, and alignment.",
  },
  {
    label: "Company",
    href: "/company",
    description: "Mission, roadmap, newsroom, and enterprise partnerships.",
  },
];

export type ModalityKind = "Text" | "Image" | "Video" | "Voice" | "Vision";

export interface AIModality {
  id: string;
  kind: ModalityKind;
  modelName: string;
  headline: string;
  description: string;
  metric: string;
  accent: string;
}

export const AI_MODALITIES: AIModality[] = [
  {
    id: "text",
    kind: "Text",
    modelName: "Setica Nexus 2",
    headline: "Long-horizon reasoning & code",
    description:
      "2M-context foundation reasoning, autonomous repository engineering, and verifiable tool calling.",
    metric: "2M context",
    accent: "text-emerald-400",
  },
  {
    id: "image",
    kind: "Image",
    modelName: "Setica Imagen",
    headline: "Photorealistic synthesis & editing",
    description:
      "High-fidelity image generation, crisp typography rendering, and deterministic product restyling.",
    metric: "4K native",
    accent: "text-sky-400",
  },
  {
    id: "video",
    kind: "Video",
    modelName: "Setica Motion",
    headline: "Temporally coherent video",
    description:
      "Consistent physics, camera control, and multi-shot narrative synthesis directly from prompts or frames.",
    metric: "1080p · 60fps",
    accent: "text-cyan-400",
  },
  {
    id: "voice",
    kind: "Voice",
    modelName: "Setica Voice",
    headline: "Duplex speech-to-speech",
    description:
      "Natural prosody, instant interruption handling, and multilingual real-time voice agents.",
    metric: "< 210ms turn",
    accent: "text-amber-400",
  },
  {
    id: "vision",
    kind: "Vision",
    modelName: "Setica Omni Vision",
    headline: "Live video & spatial perception",
    description:
      "Real-time screen, document, and camera stream comprehension for autonomous UI and edge agents.",
    metric: "60fps stream",
    accent: "text-indigo-400",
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
    badge: "Text & Reasoning",
    tagline: "Frontier multimodal reasoning, coding & long-horizon agency",
    summary:
      "Our flagship foundation model built for complex multi-step reasoning, scientific synthesis, and reliable enterprise tool execution.",
    contextWindow: "2M tokens",
    latency: "First token < 380ms",
    modalities: ["Text", "Code", "Vision", "Tool Use"],
    accent: "from-emerald-400 to-sky-400",
    highlights: [
      "Adaptive test-time compute for verifiable deep reasoning",
      "Native 2M-token cross-modal memory with structured JSON outputs",
      "Built-in autonomous coding and repository-scale planning",
    ],
    benchmarks: [
      { label: "Frontier Reasoning (GPQA)", score: "84.6%" },
      { label: "Agentic Coding (SWE-bench)", score: "72.4%" },
      { label: "Multimodal QA (MMMU)", score: "81.9%" },
    ],
  },
  {
    id: "setica-imagen",
    name: "Setica Imagen",
    badge: "Image",
    tagline: "Studio-grade image generation, layout & precision inpainting",
    summary:
      "Purpose-trained visual diffusion-transformer delivering accurate typography, consistent brand subjects, and rapid iterative editing.",
    contextWindow: "4K resolution",
    latency: "Render < 1.8s",
    modalities: ["Text-to-Image", "Inpainting", "Style Lock"],
    accent: "from-sky-400 to-cyan-300",
    highlights: [
      "Photorealistic lighting, product staging, and exact text rendering",
      "Multi-reference character and brand asset consistency",
      "Mask-free conversational region editing via API",
    ],
    benchmarks: [
      { label: "Prompt Alignment", score: "94.2%" },
      { label: "Typography Accuracy", score: "96.1%" },
      { label: "Generation Speed", score: "1.8s / frame" },
    ],
  },
  {
    id: "setica-motion",
    name: "Setica Motion",
    badge: "Video",
    tagline: "Spatiotemporal video generation with camera & motion control",
    summary:
      "Generates coherent, high-frame-rate video clips from text, reference frames, or storyboards for creative teams and automated pipelines.",
    contextWindow: "Up to 60s clips",
    latency: "1080p · 60fps",
    modalities: ["Text-to-Video", "Image-to-Video", "Camera Path"],
    accent: "from-cyan-400 to-indigo-400",
    highlights: [
      "Consistent subject identity and lighting across scene cuts",
      "Explicit camera pan, zoom, and motion trajectory controls",
      "Native audio-visual synchronization hooks with Setica Voice",
    ],
    benchmarks: [
      { label: "Temporal Consistency", score: "91.8%" },
      { label: "Output Fidelity", score: "1080p / 60fps" },
      { label: "Shot Transitions", score: "Multi-cut" },
    ],
  },
  {
    id: "setica-omni",
    name: "Setica Omni (Voice & Vision)",
    badge: "Voice & Vision",
    tagline: "Sub-210ms duplex voice & real-time 60fps stream perception",
    summary:
      "Unified sensory transformer for natural speech-to-speech conversations, live camera understanding, OCR, and screen-aware automation.",
    contextWindow: "256K tokens",
    latency: "Audio turn < 210ms",
    modalities: ["Voice", "Vision", "Live Video", "OCR"],
    accent: "from-amber-400 to-emerald-400",
    highlights: [
      "Full-duplex conversational audio with natural emotion and interruption",
      "60fps frame stream comprehension with spatial grounding",
      "High-accuracy document, UI, and real-world scene parsing",
    ],
    benchmarks: [
      { label: "Duplex Voice Latency", score: "210ms" },
      { label: "Video Temporal QA", score: "83.8%" },
      { label: "Document OCR Precision", score: "98.4%" },
    ],
  },
];

export interface SiliconHardware {
  id: string;
  name: string;
  category:
    | "Flagship Accelerator"
    | "Memory & CXL"
    | "Edge & Vision SoC"
    | "Interconnect IP"
    | "Serving Fabric";
  tagline: string;
  specs: { label: string; value: string }[];
  description: string;
}

export const SILICON_STACK: SiliconHardware[] = [
  {
    id: "gpu-accelerator",
    name: "Setica GPU-Class AI Accelerator",
    category: "Flagship Accelerator",
    tagline: "Programmable multi-tile tensor & vector silicon for training and inference",
    description:
      "Built on a shared modular tile architecture with BF16/FP32 training, INT8/INT4 inference, and a unified software stack for on-premises enterprise AI and edge servers.",
    specs: [
      { label: "Compute Core", value: "Systolic + Vector Tiles" },
      { label: "Precision", value: "BF16 / FP32 / INT8" },
      { label: "Target Workloads", value: "Training & Inference" },
      { label: "Architecture", value: "Open Modular Mesh" },
    ],
  },
  {
    id: "cxl-memory",
    name: "Memory Controller & CXL Expander",
    category: "Memory & CXL",
    tagline: "High-capacity pooled DRAM & CXL memory controller with ECC",
    description:
      "Breaks the memory wall for larger model serving—connecting accelerators to pooled DRAM over CXL with hardware ECC and compression so large models run on fewer chips.",
    specs: [
      { label: "Interface", value: "DDR4/5 + CXL.mem" },
      { label: "Reliability", value: "Inline ECC + Scrub" },
      { label: "Pooling", value: "Multi-Host Shared" },
      { label: "Role", value: "LLM Capacity Scaling" },
    ],
  },
  {
    id: "edge-vision-soc",
    name: "Edge / Vision SoC & MCU",
    category: "Edge & Vision SoC",
    tagline: "Low-power RISC-V + NPU die for cameras, drones, robotics & IoT",
    description:
      "Combines a 64-bit RISC-V CPU, tensor inference tile, ISP camera pipeline, and real-time MCU control so vision and voice models run locally with zero cloud round-trip.",
    specs: [
      { label: "Host Core", value: "64-bit RISC-V" },
      { label: "Vision Pipeline", value: "ISP + Detection NPU" },
      { label: "MCU Variant", value: "CAN-FD / Motor Ctrl" },
      { label: "Deployment", value: "On-Device Privacy" },
    ],
  },
  {
    id: "interconnect-ip",
    name: "Interconnect & Fault-Tolerance IP",
    category: "Interconnect IP",
    tagline: "Deterministic on-chip mesh & die-to-die chiplet fabric",
    description:
      "Fault-aware routing across tiles and chiplets with explicit retry and remapping—engineered for multi-die AI accelerators, aerospace, and long-life infrastructure.",
    specs: [
      { label: "Scope", value: "NoC + Die-to-Die" },
      { label: "Resilience", value: "Fault Remap + CRC" },
      { label: "Reliability", value: "Zero Silent Errors" },
      { label: "Integration", value: "Licensable IP" },
    ],
  },
  {
    id: "inference-fabric",
    name: "Setica Inference Fabric",
    category: "Serving Fabric",
    tagline: "Speculative decoding & disaggregated KV-cache serving",
    description:
      "Software-defined compute scheduler splitting prefill and decode pools across heterogeneous GPU and accelerator nodes for predictable streaming latency.",
    specs: [
      { label: "Decoding", value: "Speculative + Stream" },
      { label: "Cache", value: "Disaggregated KV" },
      { label: "Security", value: "Zero-Data Retention" },
      { label: "API Target", value: "api.setica.in/v1" },
    ],
  },
];

export type ProductCategory =
  | "AI & Tech"
  | "Business"
  | "Finance"
  | "Healthcare"
  | "Industry"
  | "Consumer"
  | "Hardware";

export type ProductStatus = "Live" | "Demo Ready" | "Early Access" | "In Dev";

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  sublabel: string;
  status: ProductStatus;
  description: string;
  href: string;
  external?: boolean;
  ctaLabel?: string;
}

/**
 * AI-First Launch Catalog (committed on `main`)
 * Focuses exclusively on Setica's core AI modalities, developer platform,
 * AI agents, and AI silicon while capturing initial market traction.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: "setica-studio",
    name: "Setica Studio",
    category: "AI & Tech",
    sublabel: "Multimodal Workspace",
    status: "Live",
    description:
      "Unified consumer and creator workspace for text reasoning, image synthesis, video generation, real-time voice, and live vision.",
    href: "/models",
    ctaLabel: "Explore Models",
  },
  {
    id: "setica-api",
    name: "Setica Unified API",
    category: "AI & Tech",
    sublabel: "Developer Platform",
    status: "Live",
    description:
      "Single REST endpoint and TypeScript/Python SDK powering Text, Image, Video, Voice, and Vision models at production scale.",
    href: "/platform",
    ctaLabel: "Open API Docs",
  },
  {
    id: "octopus",
    name: "Octopus",
    category: "AI & Tech",
    sublabel: "Domain AI Platform",
    status: "Demo Ready",
    description:
      "Domain-specialized AI assistant using multi-turn language and vision models tailored for structured enterprise workflows.",
    href: "https://octopus.ramanv.com",
    external: true,
    ctaLabel: "Open Demo",
  },
  {
    id: "synaptika",
    name: "Synaptika",
    category: "AI & Tech",
    sublabel: "AI Development",
    status: "Demo Ready",
    description:
      "AI coding editor where full web applications and APIs are architected, generated, and verified in minutes.",
    href: "/platform",
    ctaLabel: "Learn More",
  },
  {
    id: "traffic-ai",
    name: "Traffic AI",
    category: "AI & Tech",
    sublabel: "Computer Vision AI",
    status: "Demo Ready",
    description:
      "Real-time vision model traffic intelligence adjusting signal timing dynamically based on live lane density.",
    href: "/models#setica-omni",
    ctaLabel: "View Vision Model",
  },
  {
    id: "pawclaw",
    name: "Pawclaw",
    category: "AI & Tech",
    sublabel: "Autonomous Agent",
    status: "Demo Ready",
    description:
      "Open-source personal device automation agent executing customizable communication and productivity workflows.",
    href: "/platform",
    ctaLabel: "View Agent SDK",
  },
  {
    id: "ai-sales-support",
    name: "AI Sales & Support Agent",
    category: "AI & Tech",
    sublabel: "Voice & Chat Agents",
    status: "Demo Ready",
    description:
      "Autonomous voice and text agents for customer support triage, live call preparation, and structured follow-ups.",
    href: "/company",
    ctaLabel: "Request Pilot",
  },
  {
    id: "ai-chips",
    name: "Setica AI Chips",
    category: "Hardware",
    sublabel: "Custom Silicon",
    status: "In Dev",
    description:
      "Modular GPU-class AI accelerators, CXL memory expanders, edge vision SoCs, and fault-tolerant interconnect IP.",
    href: "/compute",
    ctaLabel: "Inspect Architecture",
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
      "Technical report detailing adaptive compute allocation during inference, sparse attention routing, and evaluation across math, code, and scientific reasoning.",
    readTime: "18 min read",
  },
  {
    id: "unified-multimodal",
    date: "Oct 2026",
    topic: "Multimodal",
    title: "Unified Tokenization Across Text, Image, Video, Voice, and 60fps Vision",
    abstract:
      "A single causal backbone processing interleaved text, acoustic, visual, and spatiotemporal video tokens with sub-210ms duplex voice latency.",
    readTime: "14 min read",
  },
  {
    id: "modular-silicon",
    date: "Oct 2026",
    topic: "Silicon & Systems",
    title: "One Common Tile Architecture: Modular AI Accelerators & CXL Memory Pooling",
    abstract:
      "Co-designing systolic matrix engines, CXL memory expanders, and fault-tolerant chiplet interconnects for cost-effective on-premise and cloud serving.",
    readTime: "12 min read",
  },
  {
    id: "deterministic-guardrails",
    date: "Sep 2026",
    topic: "Safety & Alignment",
    title: "Deterministic Guardrails for Long-Horizon Autonomous Agents",
    abstract:
      "Formal capability sandboxing, tool-call verification, and continuous red-teaming across enterprise and consumer deployments.",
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
    id: "multimodal-suite-launch",
    date: "Nov 2026",
    category: "Release",
    title: "Introducing Setica's 5-Modality AI Stack: Text, Image, Video, Voice & Vision",
    excerpt:
      "Our unified model family and REST API are now ready for developers and early-access partners at setica.in.",
    href: "/models",
  },
  {
    id: "chip-family-milestones",
    date: "Nov 2026",
    category: "Hardware",
    title: "GPU-Class Accelerator & CXL Memory Controller Hit Simulation Milestones",
    excerpt:
      "Advancing our common-platform silicon family spanning multi-tile AI accelerators, edge vision SoCs, and fault-tolerant interconnect IP.",
    href: "/compute",
  },
  {
    id: "unified-api-v1",
    date: "Oct 2026",
    category: "Platform",
    title: "One Endpoint for Every Modality: Setica Platform v1",
    excerpt:
      "Stream reasoning tokens, generate 4K images and HD video, and run sub-210ms voice agents from a single SDK.",
    href: "/platform",
  },
];

export const STACK_LAYERS = [
  {
    step: "01",
    title: "5 AI Modalities",
    subtitle: "Text · Image · Video · Voice · Vision",
    detail:
      "Foundation models engineered for reasoning, visual synthesis, temporal video, real-time voice, and live perception.",
    href: "/models",
  },
  {
    step: "02",
    title: "Developer API",
    subtitle: "Unified SDK · Agents · Streaming",
    detail:
      "One API key and consistent schema for structured outputs, tool calling, and multimodal generation.",
    href: "/platform",
  },
  {
    step: "03",
    title: "AI Products",
    subtitle: "Studio · Agents · Verticals",
    detail:
      "Focused software turning frontier intelligence into daily workflows for creators, developers, and teams.",
    href: "/products",
  },
  {
    step: "04",
    title: "Custom Silicon",
    subtitle: "AI Accelerator · CXL · Edge SoC",
    detail:
      "Modular accelerators, memory controllers, and edge vision chips built on one shared verification platform.",
    href: "/compute",
  },
];
