/**
 * Centralized Setica Catalog & Brand Configuration (AI-First Launch Core)
 * -----------------------------------------------------------------------
 * Controls site metadata, navigation, Setica's model suite
 * (Titanium 3B, Chitra, Drishya, Awaaz, Svar), silicon, and AI products.
 */

export const SITE_CONFIG = {
  name: "Setica",
  legalName: "Setica Technologies",
  founder: "Lingam Vamshi Krishna Reddy",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.setica.in").replace(/\/$/, ""),
  email: "hello@setica.in",
  tagline:
    "Frontier multimodal intelligence across text, image, video, voice, and vision—backed by custom AI silicon.",
  description:
    "Setica builds multimodal AI models—Titanium 3B (text), Chitra (image), Drishya (video), Awaaz (TTS), and Svar (STT)—unified developer APIs, and custom AI chips.",
  keywords: [
    "Setica",
    "Setica AI",
    "Setica Technologies",
    "Titanium 3B",
    "Setica Titanium 3B",
    "Setica Awaaz",
    "Setica Svar",
    "Setica Chitra",
    "Setica Drishya",
    "Setica API",
    "multimodal AI",
    "custom AI chips",
  ],
  sameAs: [
    "https://github.com/lingamvamshikrishnareddy/setica_web",
    "https://ramanv.com",
  ],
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
    description: "Titanium 3B, Chitra, Drishya, Awaaz, and Svar models.",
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
    description: "Technical reports, multimodal architecture, and alignment.",
  },
  {
    label: "About",
    href: "/about",
    description: "Our story, mission, core values, and leadership.",
  },
];

export type ModalityKind = "Text" | "Image" | "Video" | "Voice" | "Vision";

export interface AIModality {
  id: string;
  kind: ModalityKind;
  modelName: string;
  targetId: string;
  headline: string;
  description: string;
  metric: string;
  accent: string;
}

export const AI_MODALITIES: AIModality[] = [
  {
    id: "text",
    kind: "Text",
    modelName: "Titanium 3B",
    targetId: "titanium-3b",
    headline: "Compact reasoning, code & agents",
    description:
      "Fast 3-billion-parameter language model engineered for reasoning, tool calling, and edge or cloud deployment.",
    metric: "3B Params",
    accent: "text-emerald-400",
  },
  {
    id: "image",
    kind: "Image",
    modelName: "Chitra",
    targetId: "chitra",
    headline: "Photorealistic synthesis & editing",
    description:
      "High-fidelity visual generation, crisp typography rendering, and deterministic brand & product restyling.",
    metric: "Image Gen",
    accent: "text-sky-400",
  },
  {
    id: "video",
    kind: "Video",
    modelName: "Drishya",
    targetId: "drishya",
    headline: "Temporally coherent video",
    description:
      "Consistent motion, camera trajectory control, and multi-shot video synthesis from prompts or keyframes.",
    metric: "Video Gen",
    accent: "text-cyan-400",
  },
  {
    id: "voice",
    kind: "Voice",
    modelName: "Awaaz & Svar",
    targetId: "awaaz-svar",
    headline: "Real-time TTS & streaming STT",
    description:
      "Awaaz for expressive multilingual Text-to-Speech paired with Svar for low-latency Speech-to-Text transcription.",
    metric: "TTS · STT",
    accent: "text-amber-400",
  },
  {
    id: "vision",
    kind: "Vision",
    modelName: "Drishya Vision",
    targetId: "drishya-vision",
    headline: "Visual & spatial perception",
    description:
      "Document OCR, UI screen understanding, and real-time camera stream analysis for autonomous agents.",
    metric: "Perception",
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
  specs: { label: string; value: string }[];
}

export const AI_MODELS: AIModel[] = [
  {
    id: "titanium-3b",
    name: "Setica Titanium 3B",
    badge: "Text & Reasoning",
    tagline: "Efficient 3B foundation model for reasoning, code, and tool execution",
    summary:
      "Purpose-built 3-billion-parameter language model optimized for low-latency enterprise workflows, structured JSON output, and on-premise or edge serving.",
    contextWindow: "3B Parameters",
    latency: "Cloud & Edge Ready",
    modalities: ["Text", "Code", "Structured JSON", "Tool Calling"],
    accent: "from-emerald-400 to-sky-400",
    highlights: [
      "Compact 3B footprint built for high-throughput production serving",
      "Deterministic structured outputs and multi-step agent tool calling",
      "Optimized for quantization across GPUs and Setica edge silicon",
    ],
    specs: [
      { label: "Architecture", value: "3B Dense" },
      { label: "Primary Role", value: "Text & Code" },
      { label: "Deployment", value: "Cloud / On-Prem" },
    ],
  },
  {
    id: "chitra",
    name: "Setica Chitra",
    badge: "Image",
    tagline: "Studio-grade image generation, layout, and precision editing",
    summary:
      "Setica's visual generation model built for sharp product renders, natural lighting, accurate typography, and controllable brand imagery.",
    contextWindow: "Text-to-Image",
    latency: "Inpainting & Edit",
    modalities: ["Text-to-Image", "Inpainting", "Style Control"],
    accent: "from-sky-400 to-cyan-300",
    highlights: [
      "Photorealistic staging, poster design, and clean text rendering",
      "Consistent subject identity across iterative variations",
      "Direct REST API integration for creative and e-commerce pipelines",
    ],
    specs: [
      { label: "Modality", value: "Image Gen" },
      { label: "Editing", value: "Mask & Prompt" },
      { label: "Output", value: "High-Res PNG" },
    ],
  },
  {
    id: "drishya",
    name: "Setica Drishya",
    badge: "Video",
    tagline: "Spatiotemporal video generation with scene & motion control",
    summary:
      "Generates coherent, smooth video sequences from text prompts or reference keyframes—built for creators, marketing teams, and interactive media.",
    contextWindow: "Text & Image-to-Video",
    latency: "Temporal Consistency",
    modalities: ["Text-to-Video", "Image-to-Video", "Camera Control"],
    accent: "from-cyan-400 to-indigo-400",
    highlights: [
      "Consistent subject identity and physics across motion sequences",
      "Camera pan, zoom, and composition control from keyframes",
      "Pairs natively with Awaaz voiceovers for end-to-end video production",
    ],
    specs: [
      { label: "Modality", value: "Video Gen" },
      { label: "Conditioning", value: "Text / Frame" },
      { label: "Audio Sync", value: "Awaaz Ready" },
    ],
  },
  {
    id: "awaaz-svar",
    name: "Setica Awaaz & Svar",
    badge: "Voice (TTS & STT)",
    tagline: "Awaaz for natural speech synthesis · Svar for streaming recognition",
    summary:
      "Complete voice stack uniting Awaaz (expressive multilingual Text-to-Speech) and Svar (low-latency Speech-to-Text) for live conversational agents.",
    contextWindow: "Awaaz (TTS) · Svar (STT)",
    latency: "Real-Time Streaming",
    modalities: ["TTS (Awaaz)", "STT (Svar)", "Multilingual", "Duplex Voice"],
    accent: "from-amber-400 to-emerald-400",
    highlights: [
      "Awaaz delivers natural cadence and expressive multilingual voice output",
      "Svar transcribes live microphone and telephony audio streams accurately",
      "Designed to pair with Titanium 3B for responsive voice assistants",
    ],
    specs: [
      { label: "TTS Model", value: "Awaaz" },
      { label: "STT Model", value: "Svar" },
      { label: "Pipeline", value: "Streaming Audio" },
    ],
  },
  {
    id: "drishya-vision",
    name: "Setica Vision",
    badge: "Vision",
    tagline: "Real-time image, document, and camera stream understanding",
    summary:
      "Multimodal perception model powering document extraction, UI screen comprehension, and real-time visual monitoring across edge and cloud apps.",
    contextWindow: "Image & Stream QA",
    latency: "Edge & Cloud",
    modalities: ["Vision QA", "Document OCR", "Live Streams"],
    accent: "from-indigo-400 to-sky-400",
    highlights: [
      "Extracts structured data from documents, invoices, and screens",
      "Real-time visual scene understanding for traffic and industrial cameras",
      "Runs alongside Setica Edge / Vision SoC architectures",
    ],
    specs: [
      { label: "Modality", value: "Vision QA" },
      { label: "Extraction", value: "OCR + JSON" },
      { label: "Target", value: "Cloud & Edge" },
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
 * Focuses exclusively on Setica's core AI modalities (Titanium 3B, Chitra,
 * Drishya, Awaaz, Svar), developer platform, agents, and AI silicon.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: "setica-studio",
    name: "Setica Studio",
    category: "AI & Tech",
    sublabel: "Multimodal Workspace",
    status: "Live",
    description:
      "Unified AI workspace bringing together Titanium 3B text, Chitra image, Drishya video, Awaaz TTS, and Svar STT.",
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
      "Single REST endpoint and TypeScript/Python SDK powering Titanium 3B, Chitra, Drishya, Awaaz, and Svar.",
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
    href: "/models#drishya-vision",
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
    sublabel: "Awaaz & Svar Voice Agents",
    status: "Demo Ready",
    description:
      "Autonomous voice and chat agents powered by Titanium 3B, Awaaz TTS, and Svar STT for live support and call prep.",
    href: "/about",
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
    id: "titanium-3b-report",
    date: "Nov 2026",
    topic: "Reasoning",
    title: "Setica Titanium 3B: High-Density Reasoning & Tool Execution in 3B Parameters",
    abstract:
      "Architecture notes on training and distilling a compact 3-billion-parameter language model for low-latency enterprise and edge deployments.",
    readTime: "14 min read",
  },
  {
    id: "chitra-drishya-awaaz",
    date: "Nov 2026",
    topic: "Multimodal",
    title: "Chitra, Drishya, Awaaz & Svar: Unified Media & Speech Pipeline Design",
    abstract:
      "Coordinating image synthesis (Chitra), spatiotemporal video (Drishya), expressive TTS (Awaaz), and streaming STT (Svar) under one API.",
    readTime: "12 min read",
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
    date: "Dec 2026",
    category: "Release",
    title: "Introducing Titanium 3B, Chitra, Drishya, Awaaz & Svar",
    excerpt:
      "Setica's dedicated models for text, image, video, TTS, STT, and vision are unified under one developer platform at setica.in.",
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
      "Stream Titanium 3B responses, generate Chitra images and Drishya video, and run Awaaz/Svar voice pipelines from a single SDK.",
    href: "/platform",
  },
];

export const STACK_LAYERS = [
  {
    step: "01",
    title: "5 AI Modalities",
    subtitle: "Titanium 3B · Chitra · Drishya · Awaaz · Svar",
    detail:
      "Purpose-built models for text reasoning, image synthesis, video generation, TTS/STT voice, and visual perception.",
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
