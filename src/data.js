/**
 * @typedef {Object} ProjectLinks
 * @property {string} [github]
 * @property {string} [live]
 * @property {string} [apk]
 * @property {string} [pr]
 *
 * @typedef {Object} ProjectItem
 * @property {string} id
 * @property {string} title
 * @property {"agents"|"voice"|"ml"|"backend"|"fullstack"|"opensource"} category
 * @property {boolean} [featured]
 * @property {string} summary
 * @property {string[]} metrics
 * @property {string[]} stack
 * @property {ProjectLinks} links
 * @property {string} details
 * @property {string} [notes]
 * @property {string} [teamLabel]
 *
 * @typedef {Object} ProjectCategory
 * @property {"agents"|"voice"|"ml"|"backend"|"fullstack"|"opensource"} id
 * @property {string} label
 * @property {string} description
 */

export const personalInfo = {
  name: "Riya Rathod",
  location: "Pune, Maharashtra, India",
  email: "riyarathod415@gmail.com",
  github: "https://github.com/riyaayay",
  linkedin: "https://linkedin.com/in/riya-rathod-75651a282",
  resumeUrl: "/Riya_Rathod_Resume.pdf",
  headline: "I build AI systems and backends, and I measure whether they work.",
  subline: "B.Tech CSE (AI & ML), VIT Bhopal | BS Data Science, IIT Madras",
  languages: ["Hindi", "English", "Marathi"],
  certifications: [
    "Oracle OCI Foundations Associate",
    "AWS Skill Builder: Cloud Practitioner Essentials",
    "AWS Skill Builder: Technical Essentials",
    "NPTEL: Cloud Computing",
    "NPTEL: Introduction to IoT",
  ],
};

export const about = {
  paragraphs: [
    "I am a software and AI engineer based in Pune, pursuing a dual degree in Computer Science (AI & ML) at VIT Bhopal University and Data Science and Applications at IIT Madras.",
    "I build RAG pipelines, multi-agent workflows, machine learning models, and backend services in Python, Rust, Go, and TypeScript, and I verify them using deterministic checks, held-out evaluations, and automated test harnesses.",
  ],
};

export const education = [
  {
    id: "vit-bhopal",
    degree: "B.Tech, Computer Science and Engineering (AI & ML)",
    institution: "VIT Bhopal University, Sehore",
    cgpa: "8.7/10",
    expected: "Expected May 2027",
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "Statistics",
      "Data Structures & Algorithms",
      "DBMS",
    ],
  },
  {
    id: "iit-madras",
    degree: "BS, Data Science and Applications (Online, Dual Degree)",
    institution: "IIT Madras",
    cgpa: "8.5/10",
    expected: "Expected Oct 2028",
    coursework: [],
  },
];

export const experience = [
  {
    id: "pragati",
    role: "Full-Stack Software Engineering Intern",
    org: "Pragati Machinery Groups",
    location: "Pune, hybrid",
    period: "Jun 2026 – Oct 2026",
    bullets: [
      "Built features for a live ERP platform used daily by on-site staff entering real operational data. Ran manual, automated, and user testing; staff reported issues and I fixed and shipped them.",
      "Designed a normalized PostgreSQL schema and optimized SQL queries: retrieval latency down 35%+. Built REST APIs and moved services to Docker with CI/CD: deployment time down 40%+.",
    ],
  },
  {
    id: "nfc",
    role: "AI / Deep Learning Intern",
    org: "Nuclear Fuel Complex (NFC), Dept. of Atomic Energy",
    location: "Hyderabad",
    period: "Dec 2025 – Jan 2026",
    bullets: [
      "Researched a quality-assurance problem with plant staff and built a steel-tube defect detector (ResNet50 + Faster R-CNN, 10,000+ industrial images), 99.5% detection accuracy; refactored the pipeline into modular, testable components.",
    ],
  },
];

/** @type {ProjectCategory[]} */
export const projectCategories = [
  {
    id: "agents",
    label: "AI Agents & RAG",
    description:
      "Grounded retrieval, deterministic verification layers, and multi-agent workflows.",
  },
  {
    id: "voice",
    label: "Voice & Multilingual Products",
    description:
      "Speech-first interfaces built for multilingual and mobile workflows with strict schema validation.",
  },
  {
    id: "ml",
    label: "Machine Learning & Data",
    description:
      "Large-scale entity resolution, spatio-temporal forecasting, computer vision, fairness auditing, and control.",
  },
  {
    id: "backend",
    label: "Backend, Systems & Fintech",
    description:
      "Deterministic payment control planes, kernel IPC, geospatial reprojection, and multi-tenant isolation.",
  },
  {
    id: "fullstack",
    label: "Full-Stack Products & Automation",
    description:
      "End-to-end applications, rule-based operational validators, and automated notification pipelines.",
  },
  {
    id: "opensource",
    label: "Open Source",
    description:
      "Merged upstream backend fixes backed by regression tests and CI.",
  },
];

/** @type {ProjectItem[]} */
export const projects = [
  // Category 1: AI Agents & RAG
  {
    id: "voltagent",
    title: "VoltAgent: Voice-First Verified RAG Copilot for EV-Charging Technicians",
    category: "agents",
    featured: true,
    summary:
      "Technicians on live 400V+ chargers work with gloved hands, where a wrong spoken value (e.g. 10 min vs 5 min) is dangerous.",
    metrics: ["97.9% Recall@5", "90% wrong-answer catch"],
    stack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "Sentence-Transformers",
      "Gemini",
      "Web Speech API",
    ],
    links: {
      github: "https://github.com/riyaayay/voltagent",
    },
    details:
      "LangGraph pipeline: query agent, hybrid retrieval (BM25 + multilingual dense, reciprocal rank fusion), grounded generation with forced citations, and dual-layer verifier (zero-LLM regex gate for numbers, units, error codes, and negation + semantic check). Corpus: 711 pages across 5 manuals/specs (OCPP 2.0.1, OSHA, Wallbox), 4,857 chunks in English, Hindi, and Hinglish. Results: 97.9% Recall@5 (47/48 queries) vs 91.7% dense alone; re-chunking to the embedder's 128-wordpiece limit raised Hindi recall from 71.4% to 85.7%; verifier caught 90% of wrong answers on 60 held-out cases (13.3% false flags); 8/10 on a frozen adversarial set with two documented misses. Typed outcomes: verified answer, low-confidence fallback, source conflict, ambiguous query, declined, degraded.",
    notes:
      "Honesty note: benchmarks ran on in-process BM25 and PyTorch cosine; Elasticsearch and Qdrant adapters exist in the repo but were not run.",
  },
  {
    id: "fact-knowledge-layer",
    title: "Fact Knowledge Layer",
    category: "agents",
    featured: false,
    summary:
      "Ingests PDFs, extracts grounded facts, and checks where claims corroborate, reconcile, conflict, or lack context across documents.",
    metrics: ["4-verdict engine", "SHA-256 dedup"],
    stack: ["Python", "FastAPI", "Gemini", "SQLite"],
    links: {},
    details:
      "Uses SHA-256 deduplication, PyMuPDF + pdfplumber for prose and bordered/borderless tables, and Gemini structured-JSON extraction. Normalizes crore/lakh/million, converts periods to ISO 8601, applies rounding tolerance, and runs a deterministic 4-verdict engine (CORROBORATES, RECONCILES, LIKELY_CONFLICT, INSUFFICIENT_CONTEXT). Failed extractions are logged rather than hidden. Includes FastAPI backend and web reviewer with side-by-side evidence.",
  },
  {
    id: "sage-ide",
    title: "SAGE IDE: Adversarial Multi-Agent Code Engine",
    category: "agents",
    featured: false,
    teamLabel: "Team project · AMD Developer Hackathon (lablab.ai, May 2026)",
    summary:
      "Four agents argue live and a Red-Team interrupts mid-stream before a Nash Crucible locks a signed code output.",
    metrics: [
      "+12.4% HumanEval+ (team-reported)",
      "+8.2% SWE-Bench-Lite (team-reported)",
    ],
    stack: [
      "LangGraph",
      "FastAPI",
      "Celery",
      "Redis",
      "React",
      "Monaco",
      "WebSockets",
      "ROCm",
      "vLLM",
    ],
    links: {
      github: "https://github.com/riyaayay/SAGE-IDE",
    },
    details:
      "Team project (AMD Developer Hackathon on lablab.ai, May 2026). Four agents (Architect, Implementer, Synthesizer, Red-Team) argue live; the Red-Team interrupts mid-stream with severity-tagged challenges; a Nash Crucible aggregates votes and locks a signed output. Built with a LangGraph 7-node graph, FastAPI, Celery, Redis, React + Monaco, WebSocket streaming, and Qwen/Llama models on AMD MI300X via ROCm and vLLM. Team-reported benchmarks vs. single-agent baseline: +12.4% HumanEval+, +8.2% SWE-Bench-Lite.",
    notes:
      "Team project; benchmark gains above are team-reported against a single-agent baseline.",
  },
  {
    id: "relay",
    title: "RELAY: Meeting to Document Intelligence",
    category: "agents",
    featured: false,
    teamLabel: "Team project · Milan AI Week Hackathon (May 2026)",
    summary:
      "Turns uploaded meeting recordings into speaker-labeled, drafted enterprise documents in under 90 seconds.",
    metrics: ["< 90s audio to doc", "5 document types"],
    stack: ["Gemini", "Speechmatics", "FFmpeg", "Vultr"],
    links: {
      github:
        "https://github.com/riyaayay/Relay---Real-time-Enterprise-Lifecycle-Automation-Yield",
    },
    details:
      "Team project (Milan AI Week Hackathon, May 2026). Upload a meeting recording for FFmpeg preprocessing and Speechmatics diarized transcription. The host labels speakers using 5-second audio previews and selects a document type (proposal, SOW, minutes, requirements, or strategy brief), and Gemini drafts it in under 90 seconds from audio to collaborative document.",
    notes: "Team project (Milan AI Week Hackathon, May 2026).",
  },
  {
    id: "aegis-pharma",
    title: "Aegis-Pharma PharmaScan",
    category: "agents",
    featured: false,
    summary:
      "Multi-agent adverse-drug-reaction monitoring and rural healthcare feedback via voice, chat, and simulated SMS follow-ups.",
    metrics: ["4 agent roles", "Local vector search"],
    stack: ["Python", "LangChain", "Sentence-Transformers"],
    links: {
      github: "https://github.com/riyaayay/AegisPharma-PharmaScan",
    },
    details:
      "Multi-agent system with sentinel, analyst, scribe, and communicator roles for adverse-drug-reaction monitoring and rural healthcare feedback via voice, chat, and SMS (simulated follow-ups). Uses a CSV drug-ADR knowledge base and local sentence-transformer vector search with no API rate limits.",
    notes: "Demo-grade system; SMS follow-ups are simulated.",
  },

  // Category 2: Voice & Multilingual Products
  {
    id: "vaninivesh",
    title: "VaniNivesh: Voice-First Vernacular FD Advisor",
    category: "voice",
    featured: false,
    summary:
      "First-time depositors abandon fixed-deposit pages full of English jargon; VaniNivesh guides them in Hindi, Marathi, or English.",
    metrics: ["80% booking completion (8/10)", "3 languages"],
    stack: [
      "Next.js",
      "TypeScript",
      "Vercel AI SDK",
      "Supabase",
      "Web Speech API",
      "Framer Motion",
    ],
    links: {
      github: "https://github.com/riyaayay/vani-nivesh-ai",
    },
    details:
      "Built for Blostem AI Builder Hackathon 2026. Hindi/Marathi/English voice advisor featuring RBI-guideline RAG, live FD rate comparison, mid-conversation language switching, and simulated booking. Tested with 10 users: 80% completed a simulated booking.",
    notes:
      "User-testing friction observed: Hinglish code-switching accuracy in Web Speech API, mobile mic-permission prompts, and trust hesitation around Small Finance Bank names without visible RBI/DICGC badges.",
  },
  {
    id: "switchcart",
    title: "SwitchCart: Multilingual Voice Shopping Assistant",
    category: "voice",
    featured: false,
    summary:
      "Voice command shopping assistant converting Speechmatics transcripts into Zod-validated multi-item cart and order updates.",
    metrics: ["Live web app", "Inventory-decrement checkout"],
    stack: ["Next.js", "Speechmatics", "gpt-4o-mini", "Zod"],
    links: {
      github: "https://github.com/riyaayay/switchcart",
      live: "https://switchcart.vercel.app/",
    },
    details:
      "Voice command shopping assistant assessment. Pipeline runs Speechmatics transcript -> LLM semantic parser (gpt-4o-mini with fallback splitter) -> Zod validation -> catalogue resolver -> multi-item preview -> cart -> checkout review -> verification step -> dummy payment -> order history with inventory decrement.",
    notes: "Uses a dummy payment step for assessment.",
  },
  {
    id: "pantrypilot",
    title: "PantryPilot",
    category: "voice",
    featured: false,
    summary:
      "Mobile-first voice shopping assistant with realtime partial captions, safety-gated intent execution, versioning, and undo.",
    metrics: ["Realtime STT", "Idempotent + undo"],
    stack: [
      "Speechmatics",
      "Gemini Flash",
      "Zod",
      "Supabase Auth",
      "PostgreSQL",
      "Prisma",
    ],
    links: {
      github: "https://github.com/riyaayay/pantry",
    },
    details:
      "Speechmatics realtime STT with partial captions, Gemini Flash intent extraction validated by Zod and a catalogue resolver and safety gate before any list change, Supabase Auth, PostgreSQL/Prisma, list versioning, command idempotency, undo, and mock checkout.",
  },

  // Category 3: Machine Learning & Data
  {
    id: "entity-resolution",
    title: "Business Entity Resolution, Amazon ML Challenge 2026",
    category: "ml",
    featured: true,
    summary:
      "Matched 1.73M reference businesses to 9.97M noisy vendor records across the US, India (9 Indic scripts), and unlabeled France.",
    metrics: ["0.9645 Macro F0.5", "99.9993% pairs pruned"],
    stack: [
      "PyTorch",
      "XGBoost (CUDA)",
      "AWS Glue",
      "PySpark",
      "Athena",
      "Lambda",
    ],
    links: {
      github: "https://github.com/riyaayay/semantic_submission",
    },
    details:
      "Multi-path blocking cut 99.9993% of comparisons (128.7M candidate pairs); 50 GPU pairwise features; XGBoost (CUDA); unsupervised per-country self-training; set-level transformer adjudication network (488,784 parameters). Validation Macro F0.5 rose from 0.857 baseline to 0.9645. Delivered as an AWS lakehouse: Glue PySpark ETL (3 min 57 s, $0.058), Parquet star schema 62.7% smaller than raw TSVs, Athena SQL, and a Lambda quality gate running 5 integrity checks with 0 violations across 5.8M links. Runs on one laptop GPU (RTX 5070 Ti).",
    notes:
      "Honesty note: the final submission file uses the 0.9645 model for France and US, and the 0.9513 model for India because full inference did not finish before the deadline.",
  },
  {
    id: "gridlock-2",
    title: "Gridlock 2.0: Spatio-Temporal Traffic Demand Forecasting",
    category: "ml",
    featured: false,
    summary:
      "15-minute traffic demand forecasting across 1,249 geohash regions using tree ensembles plus residual TCN.",
    metrics: ["60.9238 OOF score", "10.3 min on A100"],
    stack: [
      "LightGBM",
      "XGBoost",
      "CatBoost",
      "PyTorch (TCN + FiLM)",
      "GCP A100",
    ],
    links: {
      github: "https://github.com/riyaayay/flipkart_challenge",
    },
    details:
      "Flipkart GRiD challenge. LightGBM/XGBoost/CatBoost ensemble + PyTorch Temporal Convolutional Network with FiLM conditioning learning the tree model's residuals, blended with OLS. Built 99 engineered features from 119,000+ records with leak-free lags up to 24 hours and GroupTimeSeriesSplit; out-of-fold score 60.9238; full CV + training in 10.3 minutes on a GCP A100 with mixed precision.",
  },
  {
    id: "polarsolarnet",
    title: "PolarSolarNet: HALO CME Detection",
    category: "ml",
    featured: false,
    summary:
      "Polar-coordinate circular convolutions on SOHO/LASCO coronagraph imagery to capture full 360-degree halo signatures.",
    metrics: ["360° circular conv", "Carrington-rotation splits"],
    stack: ["PyTorch", "CatBoost", "OpenCV", "SunPy", "Colab T4"],
    links: {
      github: "https://github.com/riyaayay/HALO-CME-Prediction",
    },
    details:
      "Converts SOHO/LASCO coronagraph images to polar coordinates and uses circular convolutions to capture the full 360-degree signature; hybrid CNN + CatBoost out-of-fold stacking; Carrington-rotation temporal splits to prevent leakage; evaluated with AUC-ROC, TSS, HSS2, and false alarm rate.",
    notes: "No benchmark result numbers are stated for this project.",
  },
  {
    id: "nyaya",
    title: "NYAYA: Neural Fairness Auditing for Your Algorithms",
    category: "ml",
    featured: false,
    summary:
      "Three-sided accountability platform (data owner, citizen, regulator) detecting proxy discrimination in lending models.",
    metrics: ["3-sided audit", "DPDP Act 2023 framing"],
    stack: [
      "FastAPI",
      "React",
      "Vite",
      "SHAP",
      "Gemini",
      "BigQuery",
      "Firestore",
      "Cloud Run",
    ],
    links: {
      github: "https://github.com/riyaayay/nyaya",
    },
    details:
      "Detects proxy discrimination (e.g. PIN codes acting as proxies) in lending models, framed around India's DPDP Act 2023. Uses SHAP LinearExplainer attributions, Gemini explanations (including Hindi), BigQuery analytics, Firestore, FastAPI, React + Vite, and Cloud Run.",
  },
  {
    id: "choke-controller",
    title: "Autonomous Production Choke Controller",
    category: "ml",
    featured: false,
    summary:
      "Closed-loop controller for a naturally flowing oil well that rejects candidates predicted to violate pressure limits.",
    metrics: ["3 scenarios", "WHP/FLP/BHP guard"],
    stack: ["Python"],
    links: {
      github: "https://github.com/riyaayay/choke",
    },
    details:
      "Includes open-loop step test, model identification, closed-loop control that rejects any candidate predicted to violate WHP/FLP/BHP pressure limits, three scenarios, margin dashboard, and a naive-vs-robust comparison.",
    notes:
      "Honesty note: uses a reconstructed stand-in simulator and placeholder pressure limits.",
  },

  // Category 4: Backend, Systems & Fintech
  {
    id: "accesspilot",
    title: "AccessPilot: Payments Control Plane for AI-Agent Spend",
    category: "backend",
    featured: true,
    summary:
      "Control plane built on Juspay's Hyperswitch so AI agents never exceed budgets, never double-charge, and fail closed.",
    metrics: ["1 charge / 1,000 retries", "64 ms p95 (sandbox)"],
    stack: ["Rust", "Axum", "PostgreSQL 16", "Hyperswitch"],
    links: {},
    details:
      "Budget reservation is one atomic conditional UPDATE alongside write-ahead idempotency keys, a two-transaction purchase flow, a pure policy engine, a SHA-256 chained append-only ledger, and a two-way reconciler. Measured by a 10-test harness: 1,000 identical requests produced 1 provider charge; 100,000 property-test cases had 0 disagreements against a reference model; ledger tamper detection caught 100/100; reconciliation detected 50/50 injected drifts; Hyperswitch sandbox matched 10/10 (p95 64 ms).",
    notes: "Not in scope: real money and PCI data.",
  },
  {
    id: "vchar-ipc",
    title: "vchar_ipc: Linux Kernel Character Device Driver",
    category: "backend",
    featured: false,
    summary:
      "Thread-safe loadable Linux kernel module exposing /dev/vchar_ipc for low-latency user/kernel IPC.",
    metrics: ["4.46 µs round trip", "719.9x vs file I/O"],
    stack: ["C", "Linux Kernel (5.15–7.0+)", "udev", "ioctl"],
    links: {
      github: "https://github.com/riyaayay/char-driver-ipc",
    },
    details:
      "Uses alloc_chrdev_region, udev, mutex-serialized read/write/ioctl, copy_to/from_user, and kernel 5.15 to 7.0+ compatibility guards. Benchmarked on Ubuntu 24.04 (kernel 6.8) over 10,000 iterations with 64-byte payloads: 4.46 microseconds round trip vs 3,211.07 microseconds for synchronous file I/O (719.9x faster).",
  },
  {
    id: "geospatial-api",
    title: "Geospatial File Measurement API",
    category: "backend",
    featured: false,
    summary:
      "Computes Shapefile or KML feature area and length in metres via per-feature equal-area reprojection.",
    metrics: ["213 pytest tests", "Within 0.05% of Geod/PostGIS"],
    stack: ["FastAPI", "PostgreSQL 16", "PostGIS 3.4", "shapely", "pyproj"],
    links: {
      github: "https://github.com/riyaayay/geospatial-measurement-api",
    },
    details:
      "Accepts Shapefile (.zip) or KML and returns each feature's area or length in metres, reprojecting each feature to an equal-area projection centred on itself instead of measuring in degrees. Verified by 213 pytest tests against pyproj.Geod and PostGIS within 0.05%.",
  },
  {
    id: "proofclose",
    title: "ProofClose: Settlement Reconciliation Controller",
    category: "backend",
    featured: false,
    summary:
      "Deterministic settlement-to-ledger-to-bank reconciliation using integer-paise math and typed exceptions.",
    metrics: ["~120 synthetic records", "Zero fuzzy matching"],
    stack: ["Next.js", "SQLite", "Razorpay Test Mode"],
    links: {
      github: "https://github.com/riyaayay/proofclose",
      live: "https://proofclose.vercel.app/",
    },
    details:
      'Matches settlement rows to merchant ledgers and bank deposits, closing or raising a typed exception (a "no close" result is a valid outcome). Built with a deterministic engine using integer-paise arithmetic and zero fuzzy matching, a Razorpay Test Mode read-only adapter, and a reviewer audit log.',
    notes:
      "Evaluated on a seeded synthetic cohort of about 120 synthetic records; metrics are on synthetic data.",
  },
  {
    id: "wordduel",
    title: "WordDuel: Real-Time Multiplayer Word Game",
    category: "backend",
    featured: false,
    summary:
      "Goroutine-per-match Go WebSocket server with trie validation, reconnect-safe sync, and native Android client.",
    metrics: ["90s rounds", "20-client load tool"],
    stack: ["Go", "WebSockets", "PostgreSQL", "Kotlin", "Jetpack Compose"],
    links: {
      github: "https://github.com/riyaayay/worduel-complete",
    },
    details:
      "Go backend (one goroutine owns each match's state, channels for matchmaking and moves, trie word validation, WebSockets), PostgreSQL persistence, server-authoritative scoring, 90-second rounds, and reconnect-safe sync; paired with a native Kotlin/Jetpack Compose Android client (released APK on GitHub), go test suite, and a 20-client load tool.",
  },
  {
    id: "taskflow-api",
    title: "TaskFlow API",
    category: "backend",
    featured: false,
    summary:
      "Practice backend project implementing JWT auth, per-user scoped task CRUD, validation, and Spring MVC tests.",
    metrics: ["Practice backend project", "JUnit 5 + MockMvc"],
    stack: [
      "Spring Boot 3",
      "Spring Security",
      "JWT",
      "MySQL",
      "H2",
      "JUnit 5",
      "Mockito",
    ],
    links: {
      github: "https://github.com/riyaayay/taskflow-api",
    },
    details:
      "Practice backend project built with Spring Boot 3, Spring Security (JWT), and MySQL (H2 by default). Features registration/login, task CRUD scoped per user, pagination and filtering, field-level validation, centralized exception handling, BCrypt, and JUnit 5 + Mockito + MockMvc tests.",
  },
  {
    id: "familyvault",
    title: "FamilyVault",
    category: "backend",
    featured: false,
    summary:
      "Multi-tenant joint-family platform with PostgreSQL RLS, scoped Neo4j kinship paths, and gated face auto-publishing.",
    metrics: ["Dual-DB tenant isolation", "Graph-computed kinship"],
    stack: ["PostgreSQL (RLS)", "Neo4j"],
    links: {
      github: "https://github.com/riyaayay/FamilyVault-develop",
    },
    details:
      "Private multi-tenant platform for a joint family's documents, health records, relationships, and memories. Enforces tenant isolation across two databases (PostgreSQL Row Level Security; Neo4j scoped and tested explicitly); computes kinship titles (Chacha, Tauji, Mama, Bua, Masi) from graph paths rather than stored labels; uses one UUID as user ID, graph node ID, and biometric key; auto-publishes face matching only when every face clears a conservative threshold, otherwise routing to human review.",
  },

  // Category 5: Full-Stack Products & Automation
  {
    id: "nudgebot",
    title: "NudgeBot",
    category: "fullstack",
    featured: true,
    summary:
      "Polls student portals every 10 minutes, diffs against SQLite state, and sends one-line Claude-summarized Telegram alerts.",
    metrics: ["78% active at 4 wk (11/14)", "63 deadlines/drops caught"],
    stack: ["Python", "SQLite", "Claude API", "Telegram Bot API", "Canvas API"],
    links: {
      github: "https://github.com/riyaayay/nudgebot",
    },
    details:
      "Built after missing a deadline. Polls a student portal every 10 minutes (Canvas API or generic HTML), diffs assignments and grades against SQLite state, and uses Claude API to turn raw HTML/JSON into one-line Telegram alerts. Structured as scheduler, scraper, diff engine, summarizer, and notifier. Onboarded 14 classmates, 78% (11/14) active after 4 weeks, 63 deadlines and grade drops caught. Feedback fixes: /pause and quiet hours (grading scripts caused 2 AM pings), JSON selector presets for non-CS classmates, and exponential backoff for Sunday portal maintenance.",
  },
  {
    id: "kiln-qa",
    title: "Kiln-QA: Biochar Kiln-Run Validation and Field-Ticket Triage",
    category: "fullstack",
    featured: false,
    summary:
      "10 deterministic validation rules for biochar kiln runs plus multilingual triage of operator complaints.",
    metrics: ["0 FP / 0 FN (300 runs)", "83.3% keyword triage"],
    stack: ["Python", "Gemini", "Streamlit", "Excel"],
    links: {
      github: "https://github.com/riyaayay/kiln",
    },
    details:
      "10 deterministic rules (missing fields, invalid values, GPS outside site, moisture, thermal band 450 to 850 °C, yield ratio, missing media, media sequence, duplicate photo, mass balance) decide every PASSED / NEEDS_REVIEW / REJECTED verdict; an LLM is never used for pass/fail. Achieved 0 false positives and 0 false negatives across all 10 rules on 300 synthetic runs (182 passed, 58 review, 60 rejected). Triages Hindi, Hinglish, Marathi, Gujarati, and English operator complaints: keyword baseline 83.3% category accuracy (25% on Gujarati, reported openly), Gemini fallback, confidence under 0.70 routed to a human. Includes Streamlit dashboard, 4-sheet Excel weekly report, and one-page mobile PRD.",
    notes:
      "All data synthetic, thresholds illustrative, no carbon-credit math.",
  },
  {
    id: "compiq",
    title: "CompIQ: Compensation Intelligence Platform",
    category: "fullstack",
    featured: false,
    summary:
      "Level-based salary exploration, P25–P75 ranges, city cost-of-living offer comparison, and underpayment calculator.",
    metrics: ["P25–P75 ranges", "COL-adjusted comparison"],
    stack: [
      "Next.js 14",
      "Prisma",
      "Neon Postgres",
      "Zod",
      "Recharts",
      "Google OAuth",
      "Vercel",
    ],
    links: {},
    details:
      "Salary exploration by level instead of job title (company, level, role, city flow), median and P25 to P75 ranges, offer comparison adjusted for city cost of living, and percentile-based underpayment calculator. Built with Next.js 14, Prisma, Neon Postgres, Zod, Recharts, Google OAuth, and Vercel with GitHub-triggered CD.",
  },
  {
    id: "annadata-ai",
    title: "Annadata.AI",
    category: "fullstack",
    featured: false,
    summary:
      "Hyper-local food and health offline PWA with Gemini Vision report scanning, dialect translation, and millet meal planning.",
    metrics: ["Offline PWA (Workbox)", "Dialect translation"],
    stack: ["Gemini Vision", "Workbox (PWA)", "Google Fit"],
    links: {
      github: "https://github.com/riyaayay/annadata-ai",
    },
    details:
      "AMD Slingshot Food & Health App. Gemini Vision lab/nutrition report scanner with dialect translation, local millet meal planner for families, mood analytics, Google Fit alerts, community voice posts, and offline PWA support (Workbox).",
    notes: "Mandi prices are mocked.",
  },

  // Category 6: Open Source
  {
    id: "simple-invoicing-pr",
    title: "Simple Invoicing (GST Billing), Backend Contribution",
    category: "opensource",
    featured: false,
    summary:
      "Fixed PostgreSQL NUMERIC(12,3) stock overflow HTTP 500 crashes with pre-write validation, rounding cutoff, and rollback.",
    metrics: ["PR #765 merged", "3,260 CI tests"],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "pytest",
      "GitHub Actions",
    ],
    links: {
      pr: "https://github.com/nikhilb2/simple-invoicing-free-gst-billing-software/pull/765",
    },
    details:
      "Fixed stock updates that overflowed a PostgreSQL NUMERIC(12,3) column and crashed with HTTP 500. Added pre-write validation returning HTTP 400 naming the product, a rounding-aware cutoff, and transaction rollback so refused changes leave stock and invoices unchanged. Added regression tests for overflow, boundary, and rollback cases; PR approved and merged after CI (3,260 tests).",
  },
];

export const skillGroups = [
  {
    id: "languages",
    label: "Languages",
    items: [
      "Python",
      "SQL",
      "TypeScript/JavaScript",
      "Java",
      "Rust",
      "Go",
      "C",
      "Kotlin",
    ],
  },
  {
    id: "ai-llm",
    label: "AI & LLM",
    items: [
      "RAG (hybrid BM25 + dense, rank fusion)",
      "multi-agent systems (LangGraph, LangChain)",
      "Claude / Gemini / OpenAI APIs",
      "tool calling",
      "prompt chaining",
      "LLM evaluation and verification",
      "Sentence-Transformers",
      "speech (Web Speech API, Speechmatics)",
    ],
  },
  {
    id: "ml-data",
    label: "ML & Data",
    items: [
      "PyTorch",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "scikit-learn",
      "Pandas",
      "SHAP",
      "feature engineering",
      "ETL",
      "data validation",
    ],
  },
  {
    id: "backend-systems",
    label: "Backend & Systems",
    items: [
      "FastAPI",
      "Axum (Rust)",
      "Go (goroutines, WebSockets)",
      "Spring Boot",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Neo4j",
      "Redis",
      "Linux kernel modules",
    ],
  },
  {
    id: "frontend-mobile",
    label: "Frontend & Mobile",
    items: [
      "Next.js",
      "React",
      "Redux Toolkit",
      "Recharts",
      "Streamlit",
      "Kotlin/Jetpack Compose",
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    items: [
      "AWS (S3, Glue, Athena, Lambda, EventBridge)",
      "GCP (Compute Engine, A100)",
      "Vercel",
      "Docker",
      "Git",
      "GitHub Actions",
      "CI/CD",
    ],
  },
];

export const achievements = [
  {
    id: "nasscom",
    title: "Top 10 Finalist, NASSCOM Tech Developers Hackathon 2025, AI Track",
    detail: "Selected among 3,800+ teams.",
  },
  {
    id: "amazon-mlss",
    title: "Shortlisted, Amazon ML Summer School",
    detail: "3,000 selected from 134,000+ applicants.",
  },
  {
    id: "dsa",
    title: "500+ DSA problems solved",
    detail: "Consistent algorithmic practice across data structures and algorithms.",
  },
  {
    id: "oss-pr",
    title: "Merged open-source contribution",
    detail:
      "Backend stock validation and rollback fix in Simple Invoicing (PR #765, 3,260 CI tests).",
  },
];

export const liveDemos = [
  {
    label: "SwitchCart",
    url: "https://switchcart.vercel.app/",
  },
  {
    label: "ProofClose",
    url: "https://proofclose.vercel.app/",
  },
];

export const mergedPR = {
  label: "Simple Invoicing PR #765",
  url: "https://github.com/nikhilb2/simple-invoicing-free-gst-billing-software/pull/765",
};
