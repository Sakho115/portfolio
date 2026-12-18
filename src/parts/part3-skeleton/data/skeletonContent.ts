/**
 * Verified Content & Architecture Store for Part 3 (Skeleton World) and Observatory Dossiers.
 * Contains ONLY verified engineering data, honest status levels, and structured research tracks
 * without fabricated metrics, synthetic articles, or temporary template placeholders.
 */

export type ProjectCategory =
  | 'All'
  | 'AI / ML'
  | 'Security'
  | 'Systems'
  | 'Web3'
  | 'Research'
  | 'Applications'
  | 'Experiments';

export type ProjectStatus =
  | 'Concept'
  | 'In Development'
  | 'Prototype'
  | 'Implemented'
  | 'Active Ecosystem'
  | 'Experimental';

export type ProjectVisualKind =
  | 'blackwall'
  | 'trace'
  | 'mirror'
  | 'phantom'
  | 'genesis'
  | 'xaden'
  | 'project-red'
  | 'nexaverse'
  | 'drishti'
  | 'harvey'
  | 'luvion'
  | 'archive';

export interface ExperimentTrack {
  name: string;
  status: string;
  focus: string;
  notes: string;
}

export interface SkeletonProject {
  id: string;
  code: string;
  name: string;
  fullName: string;
  category: Exclude<ProjectCategory, 'All'>;
  secondaryCategories?: Exclude<ProjectCategory, 'All'>[];
  status: ProjectStatus;
  featured: boolean;
  visualType: ProjectVisualKind;
  shortDescription: string;
  overview: string;
  problem: string;
  proposedApproach: string;
  architectureLabel?: 'Architecture' | 'Architecture Direction' | 'Planned Investigation';
  architecture: string[];
  workflow?: string[];
  securityConsiderations?: string[];
  designDecisions: string;
  challenges: string;
  currentStatusNotes: string;
  futureDirection: string;
  experimentsBreakdown?: ExperimentTrack[];
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

export const skeletonIdentity = {
  moniker: 'SAKHO115',
  roleLine: 'Builder · Developer · Researcher · Systems Thinker',
  headline: 'Systems, Structure & The Things That Live Beneath The Surface.',
  statement:
    'I build systems. I explore ideas. I solve problems. I experiment. I create things that matter.',
  subNote:
    'An archive of systems, security boundaries, intelligent experiments, graph investigations and ideas being pushed into existence.',
  githubUrl: 'https://github.com/Sakho115',
} as const;

export const projectsArchive: SkeletonProject[] = [
  {
    id: 'blackwall',
    code: 'ARC-01',
    name: 'BLACKWALL',
    fullName: 'BLACKWALL — AI Security Firewall',
    category: 'Security',
    secondaryCategories: ['AI / ML', 'Systems'],
    status: 'Concept',
    featured: true,
    visualType: 'blackwall',
    shortDescription:
      'An AI security firewall concept designed to protect AI systems and agentic applications from AI-specific threats, including prompt injection, adversarial context and sensitive-data exposure.',
    overview:
      'Blackwall explores a defensive policy perimeter positioned in front of LLM and tool-calling agent pipelines, inspecting untrusted context before prompts reach reasoning models or privileged actions execute.',
    problem:
      'Traditional network and web firewalls inspect transport payloads and static signatures, leaving LLM pipelines exposed to indirect prompt injection, poisoned retrieval context, tool abuse, and data exfiltration through generated output.',
    proposedApproach:
      'Structure security enforcement into an explicit multi-stage inspection boundary separating untrusted user or retrieved context, policy gating on agent tool calls, and egress sensitive-data inspection.',
    architectureLabel: 'Architecture Direction',
    architecture: [
      'Threat Model & Untrusted Input Boundaries (Planned)',
      'Ingress Prompt & Context Inspection Boundary (Architecture Direction)',
      'Policy Enforcement & Sensitive-Data Leakage Filter (Planned)',
      'Agent Tool-Permission Isolation & Failure Handling (Planned)',
    ],
    securityConsiderations: [
      'Direct and indirect prompt injection across retrieved documents',
      'Sensitive data and credential leakage inside generated model outputs',
      'Unauthorized or unintended agent tool invocations and privilege escalation',
      'Graceful fail-closed behavior under inspection failure scenarios',
    ],
    designDecisions:
      'Keep policy enforcement external to the foundation model weights so defensive rules remain inspectable, auditable, and independent of individual LLM providers.',
    challenges:
      'Balancing low-latency ingress/egress inspection against ambiguous adversarial phrasing and avoiding brittle regex-only blocking.',
    currentStatusNotes:
      'Active concept and threat-model specification stage. Inspection boundaries and guardrail architecture are designed conceptually; production implementation and benchmark harnesses are not claimed as complete.',
    futureDirection:
      'Develop modular Python guardrail middleware, adversarial prompt test suites, and deterministic tool-permission sandboxes.',
    technologies: [
      'Python',
      'AI Security',
      'LLM Guardrails',
      'Agent Security',
      'Prompt Injection Defense',
      'Input & Context Inspection',
    ],
    githubUrl: 'https://github.com/Sakho115',
  },
  {
    id: 'trace',
    code: 'ARC-02',
    name: 'TRACE',
    fullName: 'TRACE — Targeted Risk Analysis and Crypto Evidence',
    category: 'Web3',
    secondaryCategories: ['Research', 'Security', 'AI / ML'],
    status: 'In Development',
    featured: true,
    visualType: 'trace',
    shortDescription:
      'A targeted blockchain investigation architecture focused on suspicious wallet traversal, transaction graph reconstruction, explainable risk assessment and probable Virtual Asset Service Provider attribution.',
    overview:
      'TRACE approaches crypto-fraud and suspicious-flow triage outward from a victim-reported wallet, reconstructing constrained multi-hop transaction graphs and surfacing explainable structural and temporal risk evidence.',
    problem:
      'Following obfuscated on-chain transfers across layered intermediary hops demands explainable subgraph reconstruction tailored to reported incidents, rather than broad indiscriminate chain surveillance.',
    proposedApproach:
      'Anchor graph traversal strictly to victim-reported seed addresses, store topological paths in graph-capable relational storage, extract temporal flow patterns, and pair gradient-boosted scoring with SHAP attributions.',
    architectureLabel: 'Architecture Direction',
    architecture: [
      'Targeted Suspicious Wallet Intake & Multi-Hop Traversal (In Development)',
      'Graph Persistence & Subgraph Reconstruction: PostgreSQL + Apache AGE + NetworkX',
      'Temporal Transaction Pattern & Dynamic Graph Learning: DyGLib / DyGFormer (Research)',
      'Explainable Risk Scoring & Probable VASP Attribution Evidence Trail: XGBoost + SHAP',
    ],
    workflow: [
      'Victim-reported wallet intake',
      'Privacy-scoped multi-hop traversal',
      'Transaction graph reconstruction',
      'Temporal pattern & dynamic graph analysis',
      'XGBoost risk scoring + SHAP explanations',
      'Probable VASP attribution & evidence traceability',
    ],
    securityConsiderations: [
      'Targeted investigation scoped around reported wallets rather than bulk wallet profiling',
      'Explicit confidence framing on probable VASP heuristics with traceable edge provenance',
      'Separation between raw evidence observations and probabilistic scoring outputs',
    ],
    designDecisions:
      'Selected PostgreSQL with Apache AGE alongside NetworkX so investigative paths remain queryable, portable, and auditable alongside downstream Python ML workflows.',
    challenges:
      'High-degree mixer/exchange hubs rapidly expand traversal fan-out, and validating attribution models responsibly without overstating probabilistic certainty requires careful ground-truth scoping.',
    currentStatusNotes:
      'In development / architectural integration across graph modeling and explainability stages. Live real-time blockchain indexing deployments and validated attribution benchmarks are not claimed.',
    futureDirection:
      'Refine bounded peeling-chain traversal heuristics, expand temporal DyGLib/DyGFormer experiments, and standardize reproducible evidence export summaries.',
    technologies: [
      'Python',
      'PostgreSQL',
      'Apache AGE',
      'NetworkX',
      'DyGLib / DyGFormer',
      'XGBoost',
      'SHAP',
    ],
    githubUrl: 'https://github.com/Sakho115',
  },
  {
    id: 'mirror',
    code: 'ARC-03',
    name: 'MIRROR',
    fullName: 'MIRROR — Model-based Intelligent Risk and Route Optimization for Resilience',
    category: 'Systems',
    secondaryCategories: ['AI / ML', 'Research'],
    status: 'Concept',
    featured: true,
    visualType: 'mirror',
    shortDescription:
      'A resilience-oriented concept exploring intelligent risk modeling and route optimization under dynamic disruption scenarios.',
    overview:
      'MIRROR investigates model-based trajectory planning where path selection weighs shifting environmental hazards and disruption risks rather than optimizing solely for shortest Euclidean or distance cost.',
    problem:
      'Conventional routing engines break down or amplify operational failure when underlying transit corridors face cascading disruptions, sudden congestion, or localized risk spikes.',
    proposedApproach:
      'Represent disruption zones as dynamic risk surfaces coupled with multi-objective route optimization that balances continuity, fallback redundancy, and path cost.',
    architectureLabel: 'Planned Investigation',
    architecture: [
      'Dynamic Disruption & Spatial Risk Representation (Concept)',
      'Multi-Objective Resilience Route Optimization Layer (Concept)',
      'Fallback Corridor Re-Evaluation Loop (Planned Investigation)',
    ],
    designDecisions:
      'Decouple risk estimation models from core routing graph traversal so evolving threat conditions can dynamically update edge penalties.',
    challenges:
      'Synthesizing reliable disruption parameters and balancing computational overhead during rapid route re-planning under uncertainty.',
    currentStatusNotes:
      'Concept stage. Problem formulation and high-level research direction defined without benchmark simulations or live routing claims.',
    futureDirection:
      'Build synthetic disruption grid testbeds in Python to study Pareto trade-offs between shortest paths and resilient backup routes.',
    technologies: ['Python', 'Risk Modeling', 'Optimization', 'Route Planning', 'Resilience Analysis'],
  },
  {
    id: 'phantom',
    code: 'ARC-04',
    name: 'PHANTOM',
    fullName: 'PHANTOM — Deception & Threat Network Analysis',
    category: 'Security',
    secondaryCategories: ['Research'],
    status: 'Experimental',
    featured: true,
    visualType: 'phantom',
    shortDescription:
      'An exploratory security concept centered on deception mechanics, decoy telemetry and mapping hidden relationships across potential threat networks.',
    overview:
      'PHANTOM examines how controlled decoy artifacts and honeypot breadcrumbs can surface unauthorized reconnaissance and expose hidden links across adversary infrastructure.',
    problem:
      'Passive perimeter logging only sees known signatures after intrusion attempts occur, revealing little about coordinated upstream attacker tooling or lateral intent.',
    proposedApproach:
      'Deploy isolated low-noise deception tokens and correlate telemetry events into interaction graphs highlighting recurring infrastructure and probing sequences.',
    architectureLabel: 'Planned Investigation',
    architecture: [
      'Decoy Surface & Canary Telemetry Design (Experimental Concept)',
      'Interaction Event Capture & Correlation (Planned Investigation)',
      'Adversary Graph Relationship Mapping (Concept)',
    ],
    securityConsiderations: [
      'Strict containment between decoy surfaces and real application hosts',
      'Zero amplification risk or outbound side-effects from deceptive responders',
    ],
    designDecisions:
      'Treat decoy mechanisms strictly as isolated observational sensors rather than active offensive or retaliatory tooling.',
    challenges:
      'Differentiating opportunistic Internet scanner noise from targeted reconnaissance behavior cleanly.',
    currentStatusNotes:
      'Experimental security research concept only — not an operational enterprise security platform.',
    futureDirection:
      'Explore lightweight sandboxed telemetry collectors and structural anomaly graph sketches.',
    technologies: ['Security Research', 'Threat Analysis', 'Network Mapping', 'Deception Systems', 'Telemetry'],
  },
  {
    id: 'genesis',
    code: 'ARC-05',
    name: 'GENESIS',
    fullName: 'GENESIS — Next-Generation Systems & Platform Architecture Concept',
    category: 'Systems',
    secondaryCategories: ['Experiments'],
    status: 'Concept',
    featured: false,
    visualType: 'genesis',
    shortDescription:
      'A foundational next-generation systems and platform architecture concept emerging from ongoing experimentation.',
    overview:
      'GENESIS serves as a clean architectural sandbox investigating composable backend primitives, shared developer workflows, and modular multi-app foundations.',
    problem:
      'Repeatedly rebuilding authentication, event logging, and orchestration scaffolding slows experimental projects before core hypotheses can be tested.',
    proposedApproach:
      'Explore thin, decoupled system templates bridging TypeScript interfaces and Python compute modules without premature heavyweight framework lock-in.',
    architectureLabel: 'Architecture Direction',
    architecture: [
      'Composable Core System Primitives (Concept)',
      'TypeScript Interface Layer & Python Service Boundary (Architecture Direction)',
    ],
    designDecisions:
      'Keep modules intentionally small and replaceable so components can graduate into focused ecosystem tools cleanly.',
    challenges:
      'Avoiding over-engineering shared abstractions before real downstream project requirements justify them.',
    currentStatusNotes:
      'Early conceptual exploration recorded honestly until concrete reference modules mature.',
    futureDirection:
      'Distill validated interface and service patterns from NexaVerse and portfolio experiments.',
    technologies: ['Systems Architecture', 'TypeScript', 'Python', 'Platform Design'],
  },
  {
    id: 'xaden',
    code: 'ARC-06',
    name: 'XADEN',
    fullName: 'XADEN — AI Assistant & Career Intelligence',
    category: 'Applications',
    secondaryCategories: ['AI / ML'],
    status: 'In Development',
    featured: false,
    visualType: 'xaden',
    shortDescription:
      'An intelligent assistant focused on structured interview readiness, technical articulation and career preparation.',
    overview:
      'XADEN organizes structured interview practice around technical clarity, role context, follow-up reasoning probes, and reflective feedback loops for early-career engineers.',
    problem:
      'Self-taught builders and students often understand concepts intuitively but struggle under timed technical questioning when articulating architecture decisions clearly.',
    proposedApproach:
      'Guide users through progressive role-aligned prompt sequences that stress depth of understanding, trade-off articulation, and structured follow-ups in a React + TypeScript interface.',
    architectureLabel: 'Architecture Direction',
    architecture: [
      'Structured Session & Topic State Engine (React / TypeScript)',
      'Role-Aligned Prompt Sequencing & Context Window (In Development)',
      'Articulation Review & Targeted Follow-Up Generator (Planned)',
    ],
    workflow: [
      'Select target technical focus and difficulty framing',
      'Respond to realistic architecture or problem-solving prompts',
      'Receive structured clarification probes and weakness notes',
      'Track articulation patterns across preparation sessions',
    ],
    designDecisions:
      'Prioritize deliberate open-ended technical articulation prompts over trivial multiple-choice trivia drills.',
    challenges:
      'Preventing generic, overly complimentary LLM feedback by grounding evaluation rubrics in concrete engineering trade-offs.',
    currentStatusNotes:
      'In active iterative development; designed as a structured preparation companion rather than claiming validated hiring outcome metrics.',
    futureDirection:
      'Refine stateful session persistence, customizable rubric profiles, and technical voice/text review workflows.',
    technologies: ['React', 'TypeScript', 'AI / LLMs', 'Prompt Engineering'],
  },
  {
    id: 'nexaverse',
    code: 'ARC-07',
    name: 'NexaVerse',
    fullName: 'NexaVerse — Technology & Product Ecosystem',
    category: 'Systems',
    secondaryCategories: ['Applications', 'AI / ML', 'Web3'],
    status: 'Active Ecosystem',
    featured: false,
    visualType: 'nexaverse',
    shortDescription:
      'An overarching ecosystem uniting modular AI tools, developer platforms, Web3 experiments and community systems.',
    overview:
      'NexaVerse connects independent engineering prototypes, hackathon builds, AI workflows, and utility portals under one evolving umbrella ecosystem.',
    problem:
      'Disconnected experiments risk remaining isolated one-off repositories without shared patterns, UX discipline, or long-term synthesis.',
    proposedApproach:
      'Maintain a cohesive ecosystem identity sharing common frontend engineering patterns, cloud API tooling, and modular experimentation across AI, Web3, and automation builds.',
    architectureLabel: 'Architecture Direction',
    architecture: [
      'AI & Career Intelligence Tracks (Nexume, XADEN Concepts)',
      'Multimodal & Compliance Sprint Prototypes (Project Drishti, Project Harvey)',
      'Credential Automation & Community Tooling (LUVION Portal)',
      'Security & Graph Research Direction (BLACKWALL, TRACE)',
    ],
    designDecisions:
      'Organize NexaVerse around interoperable domain verticals rather than forcing unrelated experiments into one monolithic application.',
    challenges:
      'Allocating sustained engineering depth across diverse prototypes while maintaining honest documentation of each track’s maturity.',
    currentStatusNotes:
      'Active umbrella ecosystem coordinating ongoing student builds, hackathon prototypes, and independent research directions.',
    futureDirection:
      'Graduate strongest standalone modules into documented public releases under unified engineering standards.',
    technologies: ['React', 'TypeScript', 'Python', 'Vertex AI', 'Web3 Fundamentals', 'Firebase'],
    githubUrl: 'https://github.com/Sakho115',
  },
  {
    id: 'project-drishti',
    code: 'ARC-08',
    name: 'Project Drishti',
    fullName: 'Project Drishti — Multimodal Disaster Situational-Awareness Prototype',
    category: 'AI / ML',
    secondaryCategories: ['Applications'],
    status: 'Prototype',
    featured: false,
    visualType: 'drishti',
    shortDescription:
      'A multimodal AI situational-awareness prototype pairing computer vision and forecasting to explore early risk identification and situational awareness.',
    overview:
      'Built during intensive hackathon sprints, Project Drishti explores how visual anomaly signals from feeds can be synthesized with short-horizon crowd/risk forecasting to support situational coordination in public events and disaster management.',
    problem:
      'High-density gatherings and emerging environmental hazards produce fragmented alerts across visual streams and numerical logs, slowing coordinated awareness.',
    proposedApproach:
      'Combine Vertex AI Vision signal extraction and Vertex AI Forecasting models with Gemini API summarization inside a Firebase-backed React coordination dashboard.',
    architectureLabel: 'Architecture',
    architecture: [
      'Visual & Telemetry Intake Layer (Vertex AI Vision / Crowd & Hazard Frames)',
      'Predictive Trend Signal Exploration (Vertex AI Forecasting)',
      'Operator Triage Summaries (Gemini API)',
      'Real-Time Event State Sync (Firebase + React Interface)',
    ],
    designDecisions:
      'Pair quantitative forecasting trends with human-readable multimodal situation summaries to minimize dashboard overload during rapid decision windows.',
    challenges:
      'Hackathon prototype constraints limit real-world sensor calibration; not validated or deployed as a certified mission-critical early-warning system.',
    currentStatusNotes:
      'Hackathon AI prototype combining Google Cloud Vertex AI and Gemini API tooling.',
    futureDirection:
      'Benchmark latency under constrained video streams and separate alerting thresholds into deterministic human-in-the-loop reviews.',
    technologies: ['Vertex AI Vision', 'Vertex AI Forecasting', 'Gemini API', 'Firebase', 'Python', 'React'],
    githubUrl: 'https://github.com/Sakho115',
  },
  {
    id: 'project-harvey',
    code: 'ARC-09',
    name: 'Project Harvey',
    fullName: 'Project Harvey — Agentic Document Intelligence & Compliance Prototype',
    category: 'AI / ML',
    secondaryCategories: ['Security', 'Research'],
    status: 'Prototype',
    featured: false,
    visualType: 'harvey',
    shortDescription:
      'An agentic AI workflow exploring automated document examination, compliance checks and fraud-signal analysis.',
    overview:
      'Project Harvey investigates multi-step document verification agents that retrieve clause expectations, cross-check submitted document fields, and surface structural inconsistency or fraud cues for human review.',
    problem:
      'Manual verification of multi-page compliance filings and organizational documents is slow and misses subtle cross-document mismatches.',
    proposedApproach:
      'Index domain compliance criteria in vector storage, extract structured entities from submitted documents, and orchestrate Mistral-powered review agents highlighting verifiable anomalies.',
    architectureLabel: 'Architecture',
    architecture: [
      'Document Parsing & Structured Field Extraction (Python)',
      'Compliance Criteria Retrieval (Vector Search)',
      'Agentic Reasoning & Cross-Check Pass (Agentic AI + Mistral AI)',
      'Flagged Fraud-Signal Summary & Human Audit Queue',
    ],
    workflow: [
      'Ingest and parse structured compliance documents',
      'Retrieve baseline policy clauses via vector similarity',
      'Evaluate consistency across dates, amounts, and issuer records',
      'Output annotated discrepancy checklist for operator review',
    ],
    designDecisions:
      'Design output strictly as cited decision support requiring human verification before compliance determinations.',
    challenges:
      'Preventing hallucinated mismatch claims on noisy OCR scans requires strict snippet citation and deterministic regex cross-checks.',
    currentStatusNotes:
      'Working experimental prototype built for agentic AI hackathon and MSME compliance workflow exploration.',
    futureDirection:
      'Add stricter schema assertions on extracted dates/totals and automated evaluation benchmarks against synthetic tamper cases.',
    technologies: ['Python', 'Agentic AI', 'Mistral AI', 'Vector Search', 'React'],
    githubUrl: 'https://github.com/Sakho115',
  },
  {
    id: 'luvion-portal',
    code: 'ARC-10',
    name: 'LUVION Portal',
    fullName: 'LUVION — Internship & Credential Verification Portal',
    category: 'Applications',
    secondaryCategories: ['Systems'],
    status: 'Implemented',
    featured: false,
    visualType: 'luvion',
    shortDescription:
      'An internship and credential verification portal integrating automated certificate lookups, a Google Sheets registry and transactional email dispatch.',
    overview:
      'Engineered to give internship cohorts fast self-serve credential verification, personal acknowledgement records, downloadable certificates, and automated email communication without costly database maintenance.',
    problem:
      'Early-stage student and internship teams needed reliable certificate verification, recipient acknowledgements, and automated dispatch workflows while keeping operations lightweight and zero-cost.',
    proposedApproach:
      'Connect a responsive React + TypeScript portal frontend with Google Apps Script HTTP endpoints reading/updating a structured Google Sheets ledger and triggering Brevo transactional emails.',
    architectureLabel: 'Architecture',
    architecture: [
      'Responsive Frontend Portal & ID Search UI (React, TypeScript, Tailwind CSS)',
      'Serverless Registry Adapter & Verification Logic (Google Apps Script)',
      'Canonical Credential Ledger (Google Sheets)',
      'Automated Transactional Acknowledgement Dispatch (Brevo API)',
    ],
    workflow: [
      'Recipient enters unique Internship ID for lookup',
      'Apps Script verifies status and returns recipient metadata & certificate access',
      'Personal acknowledgement confirmation view renders verified details',
      'Automated transactional emails dispatch via Brevo integration',
    ],
    designDecisions:
      'Chose Google Sheets + Apps Script as the registry backend so non-engineering coordinators could audit or update credential records safely without manual SQL administration.',
    challenges:
      'Handling Apps Script cold-start delays and rate constraints cleanly with responsive loading states on low-bandwidth connections.',
    currentStatusNotes:
      'Implemented credential verification architecture spanning lookup flow, personal acknowledgement view, certificate access, and Brevo email dispatch.',
    futureDirection:
      'Add cryptographic verification signatures and optional public permalink verification endpoints.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Google Apps Script', 'Google Sheets', 'Brevo API'],
    githubUrl: 'https://github.com/Sakho115',
  },
  {
    id: 'nexume',
    code: 'ARC-11',
    name: 'Nexume',
    fullName: 'Nexume — AI Career Intelligence & Project Context Experiment',
    category: 'Applications',
    secondaryCategories: ['AI / ML'],
    status: 'Prototype',
    featured: false,
    visualType: 'archive',
    shortDescription:
      'A career intelligence experiment exploring project-context extraction and developer skill alignment.',
    overview:
      'Nexume studies how raw repository structure and project narratives can be mapped into clear skill evidence and role alignment summaries instead of shallow keyword stuffing.',
    problem:
      'Conventional resume checkers reward arbitrary keyword repetition rather than whether extracted project details reflect actual technical architecture and decisions.',
    proposedApproach:
      'Combine a TypeScript + React workspace with Python/Gemini contextual analysis to inspect described work, identify concrete technical depth, and surface role-alignment gaps.',
    architectureLabel: 'Architecture Direction',
    architecture: [
      'Structured Resume & Project Intake UI (React, TypeScript, Tailwind CSS)',
      'Contextual Evidence Extraction Pipeline (Python + Gemini API)',
      'Skill-to-Project Alignment Summary (Prototype)',
    ],
    designDecisions:
      'Avoid invented percentage compatibility scores in favor of explicit qualitative skill alignment notes.',
    challenges:
      'Preventing generic AI rewriting from stripping away the candidate’s authentic voice and verifiable project scope.',
    currentStatusNotes:
      'Prototype experiment investigating project context extraction and skill alignment.',
    futureDirection:
      'Pair structured project-context outputs directly into XADEN practice sessions.',
    technologies: ['React', 'TypeScript', 'Python', 'Gemini API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Sakho115',
  },
  {
    id: 'archive-stubs',
    code: 'ARC-12',
    name: 'Project Red',
    fullName: 'Project Red — Separate Experimental Research Archive',
    category: 'Experiments',
    secondaryCategories: ['Research'],
    status: 'Experimental',
    featured: false,
    visualType: 'project-red',
    shortDescription:
      'An experimental archive bringing together explorations such as Digihub, Brain-Computer Interface research and other emerging technical directions.',
    overview:
      'Project Red serves as the dark experimental umbrella cataloguing separate early-stage ideas and cross-disciplinary explorations — kept distinct rather than presented as a single merged shipping product.',
    problem:
      'Speculative R&D directions spanning disparate hardware and software domains do not fit inside finished product showcases.',
    proposedApproach:
      'Document each experimental direction independently under explicit feasibility hypotheses and non-inflated research status labels.',
    architectureLabel: 'Planned Investigation',
    architecture: [
      'Separate Experiment Catalog Index (Archival Registry)',
      'Independent Hypothesis Tracking per Track (Digihub / BCI / Emerging Studies)',
    ],
    experimentsBreakdown: [
      {
        name: 'Digihub Exploration',
        status: 'Early Concept',
        focus: 'Centralized developer/student resource & utility directory direction',
        notes: 'Independent ideation track kept distinct from BCI or security architectures.',
      },
      {
        name: 'Brain-Computer Interface (BCI) Research',
        status: 'Exploratory Study',
        focus: 'Studying signal acquisition fundamentals and human-machine neural communication papers',
        notes: 'Theoretical & conceptual research exploration — no hardware product claimed.',
      },
      {
        name: 'Emerging Interface Experiments',
        status: 'Open Sandboxes',
        focus: 'Custom shaders, GLSL transition dynamics, and experimental web art direction',
        notes: 'Ongoing creative technology testbeds feeding SAKHO115 experiences.',
      },
    ],
    designDecisions:
      'Keep individual experiments separated clearly inside the archive so exploratory studies are never confused with shipped applications.',
    challenges:
      'Scoping theoretical hardware/research interests alongside daily undergraduate coursework and software shipping.',
    currentStatusNotes:
      'Active experimental index documenting distinct research directions honestly.',
    futureDirection:
      'Publish individual technical findings and architecture breakdowns as each exploration matures.',
    technologies: ['Experimental R&D', 'Digihub Study', 'BCI Literature Review', 'Creative Systems'],
  },
];

export interface EngineeringLedgerPillar {
  id: string;
  index: string;
  code: string;
  title: string;
  summary: string;
  focusAreas: string[];
  items: string[];
  linkedProjectIds: string[];
  emphasized: boolean;
}

/**
 * Unified Phase 08 Engineering Ledger — merges duplicated skills & domains into four grounded pillars
 * without arbitrary percentages or unsupported proficiency claims.
 */
export const engineeringLedgerPillars: EngineeringLedgerPillar[] = [
  {
    id: 'ai-ml',
    index: '01',
    code: 'LEDGER I',
    title: 'AI & Machine Learning',
    summary:
      'Generative models, multi-step agentic orchestration, prompt engineering, and graph/explainable machine learning explorations tied directly to prototypes and ongoing builds.',
    focusAreas: [
      'Agentic AI workflows & structured prompt design',
      'Multimodal vision & forecasting APIs',
      'Graph learning exploration & SHAP attribution',
      'Vector search & contextual document examination',
    ],
    items: [
      'Python',
      'Generative AI',
      'Prompt Engineering',
      'Agentic AI',
      'Gemini API',
      'Vertex AI',
      'Graph Learning Exploration',
      'XGBoost',
      'SHAP',
      'FAISS',
    ],
    linkedProjectIds: ['blackwall', 'trace', 'project-drishti', 'project-harvey', 'xaden', 'nexume'],
    emphasized: true,
  },
  {
    id: 'software-engineering',
    index: '02',
    code: 'LEDGER II',
    title: 'Software Engineering',
    summary:
      'Component-driven web architecture, typed interfaces, structured relational data, core algorithms, and reliable automation tooling.',
    focusAreas: [
      'React & TypeScript application architecture',
      'Modular design systems & clean state boundaries',
      'Relational databases & automation integrations',
      'Data structures, algorithms & problem solving',
    ],
    items: [
      'Python',
      'JavaScript',
      'TypeScript',
      'React',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'SQL',
      'Git',
      'GitHub',
      'Data Structures & Algorithms',
    ],
    linkedProjectIds: ['luvion-portal', 'nexaverse', 'xaden', 'nexume', 'genesis'],
    emphasized: false,
  },
  {
    id: 'security-decentralized',
    index: '03',
    code: 'LEDGER III',
    title: 'Security & Decentralized Systems',
    summary:
      'AI safety perimeters, threat network modeling, targeted on-chain transaction graph reconstruction, and privacy-scoped investigation design.',
    focusAreas: [
      'Prompt injection & untrusted context boundaries',
      'Targeted multi-hop transaction graph analysis',
      'Resilience & dynamic disruption risk modeling',
      'Deception mechanics & decentralized fundamentals',
    ],
    items: [
      'AI Guardrails',
      'Threat Analysis',
      'Risk Modeling',
      'Blockchain Fundamentals',
      'Transaction Graph Analysis',
      'IPFS Basics',
    ],
    linkedProjectIds: ['blackwall', 'trace', 'phantom', 'mirror'],
    emphasized: true,
  },
  {
    id: 'creative-technology',
    index: '04',
    code: 'LEDGER IV',
    title: 'Creative Technology',
    summary:
      'Interactive 3D spaces, custom GLSL visual transitions, responsive accessibility engineering, and art-directed web choreography.',
    focusAreas: [
      'Declarative WebGL & procedural node graphs',
      'Custom GLSL shader dissolves & particle depth',
      'Art-directed editorial UI/UX & responsive design',
      'Hardware-aware motion choreography & reduced motion',
    ],
    items: [
      'UI / UX',
      'Interactive Interfaces',
      'Design Systems',
      'Three.js',
      'React Three Fiber',
      'GLSL',
      'Motion Design',
    ],
    linkedProjectIds: ['nexaverse', 'archive-stubs'],
    emphasized: false,
  },
];

export type TimelineCategory = 'Experience' | 'Hackathon' | 'Academic';

export interface TimelineEntry {
  id: string;
  category: TimelineCategory;
  period: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
  emphasized?: boolean;
}

export const experienceTimeline: TimelineEntry[] = [
  {
    id: 'pacet-degree',
    category: 'Academic',
    period: 'Academic Track',
    title: 'Information Technology Undergraduate Studies',
    organization: 'P.A. College of Engineering and Technology (PACET), Pollachi',
    description:
      'Pursuing undergraduate studies in Information Technology while independently architecting AI security concepts, Web3 graph investigations, and interactive web applications.',
    tags: ['Information Technology', 'PACET', 'Systems Foundations'],
  },
  {
    id: 'luvion-internship',
    category: 'Experience',
    period: 'Implemented Build',
    title: 'LUVION & Internship Verification Portal',
    organization: 'LUVION',
    description:
      'Engineered an automated internship credential verification portal integrating certificate lookups, a Google Sheets registry via Apps Script, acknowledgement views, and Brevo transactional email dispatch.',
    tags: ['React', 'TypeScript', 'Apps Script', 'Google Sheets', 'Brevo API'],
    emphasized: true,
  },
  {
    id: 'agentic-ai-day',
    category: 'Hackathon',
    period: 'Participation',
    title: 'Google Cloud × Hack2Skill Agentic AI Day',
    organization: 'Google Cloud / Hack2Skill',
    description:
      'Participated in competitive rapid prototyping of multimodal and agentic AI situational workflows built around Vertex AI and Gemini tooling (Project Drishti).',
    tags: ['Vertex AI', 'Gemini API', 'Agentic AI'],
  },
  {
    id: 'gdg-hyderabad',
    category: 'Hackathon',
    period: 'Participation',
    title: 'GDG Hyderabad Agentathon',
    organization: 'Google Developer Group Hyderabad',
    description:
      'Built and submitted autonomous workflow concepts exploring structured task coordination and real-time AI interfaces.',
    tags: ['Python', 'Vertex AI', 'React'],
  },
  {
    id: 'hackxelerate',
    category: 'Hackathon',
    period: 'Finalist',
    title: 'Hackxelerate — Finalist',
    organization: 'Hackxelerate',
    description:
      'Reached the finalist stage designing and presenting functional rapid full-stack prototypes under competitive evaluation.',
    tags: ['Finalist', 'Full-Stack', 'Rapid Prototyping'],
    emphasized: true,
  },
  {
    id: 'sih-msme',
    category: 'Hackathon',
    period: 'Participation',
    title: 'Smart India Hackathon (SIH) & Project Explorations',
    organization: 'SIH & MSME Ideathon Tracks',
    description:
      'Contributed software concepts and system flows during Smart India Hackathon (SIH) participation and MSME compliance ideation sprints.',
    tags: ['SIH', 'Problem Solving', 'Compliance Workflows'],
  },
];

export type ResearchStatus =
  | 'IDEA'
  | 'EXPLORING'
  | 'RESEARCH'
  | 'IN DEVELOPMENT';

export interface ResearchItem {
  id: string;
  code: string;
  status: ResearchStatus;
  title: string;
  question: string;
  notes: string;
  tags: string[];
}

/** Phase 08 Verified Research Laboratory Tracks */
export const researchItems: ResearchItem[] = [
  {
    id: 'res-guardrails',
    code: 'LAB-01',
    status: 'RESEARCH',
    title: 'AI Agent Guardrails',
    question:
      'How should untrusted prompt context and model tool invocations be isolated and inspected before privileged side effects execute?',
    notes: 'Core research direction guiding the BLACKWALL AI Security Firewall architecture.',
    tags: ['AI Security', 'Prompt Injection', 'BLACKWALL'],
  },
  {
    id: 'res-trace-graph',
    code: 'LAB-02',
    status: 'IN DEVELOPMENT',
    title: 'Targeted Transaction Graph Reconstruction',
    question:
      'How can victim-anchored multi-hop traversal isolate actionable investigative subgraphs cleanly without whole-chain surveillance?',
    notes: 'Foundation of TRACE using PostgreSQL, Apache AGE, and NetworkX.',
    tags: ['Graph Reconstruction', 'Privacy-Scoped', 'TRACE'],
  },
  {
    id: 'res-temporal-risk',
    code: 'LAB-03',
    status: 'RESEARCH',
    title: 'Temporal Risk Scoring',
    question:
      'What time-window cadence and hop sequencing behaviors best distinguish obfuscated laundering trails from ordinary transfers?',
    notes: 'Exploratory dynamic graph direction pairing DyGLib / DyGFormer concepts with flow telemetry.',
    tags: ['Temporal Graphs', 'DyGLib / DyGFormer', 'TRACE'],
  },
  {
    id: 'res-explainable-graph',
    code: 'LAB-04',
    status: 'RESEARCH',
    title: 'Explainable Graph Analysis',
    question:
      'How can machine-learned risk assessments expose clear structural and SHAP-based feature evidence for human investigators?',
    notes: 'Drives traceable XGBoost + SHAP evidence outputs and probable VASP attribution framing.',
    tags: ['XGBoost', 'SHAP', 'Explainability'],
  },
  {
    id: 'res-deception-telemetry',
    code: 'LAB-05',
    status: 'EXPLORING',
    title: 'Deception Telemetry',
    question:
      'What attacker infrastructure relationships become observable when low-noise decoys record unauthorized interaction chains?',
    notes: 'Exploratory threat-network study informing PHANTOM.',
    tags: ['Deception Mechanics', 'Threat Mapping', 'PHANTOM'],
  },
  {
    id: 'res-bci',
    code: 'LAB-06',
    status: 'IDEA',
    title: 'Brain-Computer Interface Exploration',
    question:
      'What neural signal decoding constraints and software interfaces govern human-computer neural interaction pathways?',
    notes: 'Long-term conceptual exploration archived inside Project Red without product claims.',
    tags: ['BCI Study', 'Neural Signals', 'Project Red'],
  },
];

export interface BuilderArchiveEntry {
  id: string;
  category:
    | 'Architecture Notes'
    | 'Engineering Decisions'
    | 'Technical Experiments'
    | 'Postmortems'
    | 'Lessons Learned'
    | 'Research Notes';
  date: string;
  title: string;
  notes: string;
}

export const BUILDER_ARCHIVE_SHELVES = [
  'Architecture Notes',
  'Engineering Decisions',
  'Technical Experiments',
  'Postmortems',
  'Lessons Learned',
  'Research Notes',
] as const;

/**
 * Reserved for genuine published technical postmortems, architecture logs, and research notes.
 * Intentionally empty until verified entries are authored — renders a clean empty-state shelf instead of fake logs.
 */
export const builderArchiveEntries: BuilderArchiveEntry[] = [];
