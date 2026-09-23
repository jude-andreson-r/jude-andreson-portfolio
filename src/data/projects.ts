// Projects data — drives the Featured Projects section.
// Spec: featured flag, status badges, expandable case studies, dynamic data source.

export type ProjectStatus =
  | "Completed"
  | "In Progress"
  | "Coming Soon"
  | "Rebuilding"
  | "Archived"
  | "Version 2";

export interface ProjectCaseStudy {
  overview?: string;
  problem?: string;
  solution?: string;
  architecture?: string[];
  features?: string[];
  techStack?: string[];
  challenges?: string;
  lessonsLearned?: string;
  futureImprovements?: string[];
  // Optional screenshots — currently no assets, so empty
  screenshots?: { src: string; alt: string }[];
  demoVideo?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string; // one-line description
  category: string;
  status: ProjectStatus;
  featured?: boolean;
  coverGradient: string; // CSS gradient string for cover (no asset uploads yet)
  accentColor: string;
  technologies: string[]; // badge list
  github?: string;
  liveDemo?: string;
  caseStudy: ProjectCaseStudy;
  // Placeholder messaging for unfinished projects
  isPlaceholder?: boolean;
}

export const projects: Project[] = [
  {
    id: "ai-smart-comms",
    title: "AI Smart Communication Assistant",
    tagline: "An AI productivity suite for email, translation & cover-letter writing.",
    category: "Generative AI / LLM Application",
    status: "Completed",
    featured: true,
    coverGradient:
      "radial-gradient(circle at 30% 30%, #1e3a8a 0%, #0a0e1a 60%), linear-gradient(135deg, #0ea5e9 0%, #1e1b4b 100%)",
    accentColor: "#22d3ee",
    technologies: ["Python", "Streamlit", "Groq LLM", "SQLite", "Prompt Engineering", "PDF Export"],
    github: "https://github.com/Jude-Andreson/ai-smart-comms",
    caseStudy: {
      overview:
        "AI Smart Communication Assistant is a complete productivity application built around a Groq-hosted large language model. It bundles several writing workflows — email generation, email replies, grammar correction, rewriting, translation, and cover-letter creation — into a single Streamlit interface. Every interaction is logged to a local SQLite database so users can review and export past sessions, and finished documents can be exported as PDFs.",
      problem:
        "Professionals and students lose hours every week to repetitive writing tasks: drafting emails, fixing grammar, translating short messages, and tailoring cover letters to job descriptions. Existing tools solve these one at a time, forcing constant context switching and copy-pasting between tabs.",
      solution:
        "I built a single Python + Streamlit workspace that orchestrates a Groq LLM through carefully tuned prompts for each writing task. The UI stays minimal — a sidebar to pick a mode, a few input fields, and an output panel — while the backend handles prompt engineering, conversation history (SQLite), and PDF rendering. The result is one app that replaces six separate tools.",
      architecture: [
        "Streamlit frontend with mode-switching sidebar",
        "Groq LLM API client with per-mode prompt templates",
        "SQLite persistence layer for conversation & document history",
        "PDF export pipeline (ReportLab) for finished documents",
        "Modular service layer — each writing mode is an isolated prompt module",
      ],
      features: [
        "AI email generation from a short brief",
        "Context-aware email reply generation",
        "Grammar & tone correction",
        "Text rewriting (formal / casual / concise)",
        "Multi-language translation",
        "Cover letter generation tailored to job descriptions",
        "Session history with SQLite persistence",
        "One-click PDF export of generated content",
      ],
      techStack: ["Python", "Streamlit", "Groq LLM API", "SQLite", "ReportLab", "Prompt Engineering"],
      challenges:
        "The hardest part was prompt discipline. Each writing mode needed a prompt that produced consistent, predictable output without leaking system instructions. I solved this by isolating each mode behind its own prompt template, validating outputs against length/format constraints, and iterating on prompts until the model behaved predictably across edge cases.",
      lessonsLearned:
        "Building six writing modes on top of one LLM taught me that prompt engineering is real engineering — not just chat. Treating prompts as code (versioned, isolated, testable) made the whole app maintainable.",
      futureImprovements: [
        "Add user authentication to persist history per user",
        "Integrate a vector store for retrieval-augmented replies",
        "Add a Chrome extension for in-browser writing assistance",
        "Migrate from SQLite to Postgres for production scale",
      ],
    },
  },
  {
    id: "emotion-detection",
    title: "Real-Time Emotion Detection System",
    tagline: "Live webcam emotion recognition with mood-based music recommendations.",
    category: "Computer Vision / Solution Design",
    status: "Completed",
    featured: false,
    coverGradient:
      "radial-gradient(circle at 70% 40%, #4c1d95 0%, #050810 60%), linear-gradient(135deg, #7c3aed 0%, #0a0a16 100%)",
    accentColor: "#a78bfa",
    technologies: ["Python", "OpenCV", "DeepFace", "TensorFlow", "NumPy"],
    github: "https://github.com/Jude-Andreson/emotion-detection",
    caseStudy: {
      overview:
        "A real-time computer vision system that detects facial emotions from a live webcam feed using OpenCV and DeepFace. Recognized emotions drive a recommendation engine that suggests music matching the user's current mood, creating an end-to-end emotion-aware experience.",
      problem:
        "Most emotion-detection demos stop at printing a label on the screen. To be useful, the system needs to (1) run in real time without lag, (2) handle imperfect lighting and angles, and (3) translate the detected emotion into something actionable for the user.",
      solution:
        "I built a pipeline that captures webcam frames with OpenCV, runs DeepFace for emotion classification, smooths predictions across frames to remove jitter, and maps each dominant emotion to a curated music category. The result is a live experience where the music reacts to how the user actually feels.",
      architecture: [
        "OpenCV video capture loop (30 FPS target)",
        "DeepFace emotion classifier per frame",
        "Temporal smoothing window to stabilise predictions",
        "Emotion → music-genre mapping table",
        "Recommendation layer that surfaces tracks for the dominant emotion",
      ],
      features: [
        "Real-time webcam emotion detection",
        "Multi-emotion confidence scoring",
        "Temporal smoothing to reduce flicker",
        "Mood-based music recommendation",
        "Live overlay of detected emotion on the video feed",
      ],
      techStack: ["Python", "OpenCV", "DeepFace", "TensorFlow", "NumPy"],
      challenges:
        "DeepFace predictions flicker heavily frame-to-frame because single-frame expressions are noisy. I solved this with a rolling smoothing window — only commit to a new dominant emotion if it persists across N consecutive frames. This made the experience feel stable without introducing noticeable latency.",
      lessonsLearned:
        "Real-time CV systems live or die by their post-processing. The model is rarely the bottleneck — the smoothing, throttling, and UX layer around it is where the real engineering happens.",
      futureImprovements: [
        "Add multi-face support for group scenarios",
        "Train a custom lightweight model for faster inference",
        "Integrate with a streaming music API (Spotify) for instant playback",
        "Add an emotion timeline visualization for the session",
      ],
    },
  },
  {
    id: "ai-story-studio",
    title: "AI Story Studio",
    tagline: "A storytelling engine that generates personalized narratives from prompts.",
    category: "Generative AI / Prompt Engineering",
    status: "Completed",
    featured: false,
    coverGradient:
      "radial-gradient(circle at 50% 50%, #0e7490 0%, #050a14 60%), linear-gradient(135deg, #06b6d4 0%, #1e1b4b 100%)",
    accentColor: "#4aa8ff",
    technologies: ["Python", "Generative AI", "Prompt Engineering", "LLM"],
    github: "https://github.com/Jude-Andreson/ai-story-studio",
    caseStudy: {
      overview:
        "AI Story Studio is a prototype application that generates personalized stories from user-supplied prompts, genres, and themes. It applies prompt-engineering patterns — role priming, context scaffolding, and structured output — to produce coherent, context-aware narratives.",
      problem:
        "Off-the-shelf LLM chat interfaces produce generic stories because they lack structured context. To generate stories that actually feel personalized, the system needs to ingest genre, theme, character constraints, and tone — then construct a prompt that gives the model a clear narrative contract.",
      solution:
        "I designed an interactive workflow where the user picks a genre, a theme, and a few narrative parameters, then the backend assembles a structured prompt that primes the LLM with a role, a tone, and explicit story constraints. The result is a generated story that respects the user's intent rather than ignoring it.",
      architecture: [
        "User-input layer (genre, theme, characters, tone)",
        "Prompt assembler that composes a structured narrative contract",
        "LLM call with role-priming and context scaffolding",
        "Output formatter that cleans and presents the story",
      ],
      features: [
        "Genre & theme selection",
        "Character and tone parameters",
        "Structured prompt assembly with role priming",
        "Context-aware personalized story generation",
        "Re-generation with adjusted parameters",
      ],
      techStack: ["Python", "Generative AI", "Prompt Engineering", "LLM API"],
      challenges:
        "The biggest challenge was making the model respect the user's parameters without breaking the narrative voice. I solved this by separating the 'system instructions' (rules, constraints) from the 'creative brief' (genre, theme, characters) inside the prompt, so the model treated constraints as hard rules and the brief as creative direction.",
      lessonsLearned:
        "Structured prompt design — separating rules from creative direction — produces dramatically more predictable output than free-form prompting. This pattern now informs every LLM app I build.",
      futureImprovements: [
        "Add chapter-by-chapter continuation with memory",
        "Add a web UI with React",
        "Integrate image generation for story covers",
        "Add a 'remix' feature to merge two generated stories",
      ],
    },
  },
  {
    id: "multi-agent-workspace",
    title: "Multi-Agent AI Collaboration Workspace",
    tagline:
      "A collaborative AI workspace where specialized agents — Frontend, Backend, UI/UX, AI Engineer, QA, Docs — build software together in real time.",
    category: "AI Engineering / Multi-Agent Systems",
    status: "In Progress",
    featured: false,
    coverGradient:
      "radial-gradient(circle at 30% 30%, #1e3a8a 0%, #050810 60%), linear-gradient(135deg, #4aa8ff 0%, #1e1b4b 100%)",
    accentColor: "#4aa8ff",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "AI APIs",
      "Multi-Agent Architecture",
    ],
    github: "https://github.com/Jude-Andreson/multi-agent-workspace",
    isPlaceholder: false,
    caseStudy: {
      overview:
        "A collaborative AI workspace where multiple specialized AI agents work together on the same project in real time. Instead of relying on a single AI assistant, each agent has its own role — Frontend, Backend, UI/UX, AI Engineer, QA, Documentation — and collaborates inside a shared workspace to build software efficiently. The system maintains project-level memory, synchronizes context between agents, and orchestrates a live collaboration workflow that feels less like chatting with a chatbot and more like working with a real engineering team.",
      problem:
        "Modern AI coding assistants treat every task in isolation. A single agent tries to do everything — frontend, backend, testing, docs — and ends up doing none of it well. Real software engineering is a team sport: different specialists handle different parts of the system, share context, and review each other's work. AI development should work the same way.",
      solution:
        "I built a workspace where each AI agent is specialized for one role. The Frontend agent thinks in components and accessibility. The Backend agent thinks in APIs and data flow. The QA agent thinks in edge cases. The Docs agent translates everything into human-readable documentation. A shared context layer keeps every agent synchronized, so when the Backend agent ships an API, the Frontend agent immediately knows the contract — and the QA agent already knows what to test.",
      architecture: [
        "React + TypeScript workspace UI with real-time agent activity panels",
        "Node.js orchestration layer that routes tasks to specialized agents",
        "Shared context store with project-level memory and synchronization",
        "Per-agent role definitions (system prompts, tool access, output contracts)",
        "Live collaboration workflow — agents post updates, request reviews, and hand off work",
        "Pluggable AI provider layer (OpenAI, Anthropic, local models) behind a unified interface",
      ],
      features: [
        "Multi-agent collaboration architecture with specialized roles",
        "Shared real-time workspace with live agent activity",
        "Specialized AI roles: Frontend, Backend, UI/UX, AI Engineer, QA, Documentation",
        "Context sharing and project-level memory between agents",
        "Live collaboration workflow with handoffs and reviews",
        "Modern AI-first development experience",
        "Scalable architecture for future agent integrations",
      ],
      techStack: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "AI APIs (OpenAI / Anthropic)",
        "Multi-Agent Orchestration",
      ],
      challenges:
        "The hardest problem was context coherence. When six agents work on the same project, they each form their own mental model — and those models drift. I solved this with a shared context store that every agent reads from before acting and writes to after completing a task. The store holds the project's current state, recent decisions, and open questions, so no agent ever operates on stale assumptions.",
      lessonsLearned:
        "Multi-agent systems live or die by their orchestration layer. The agents themselves are replaceable — what makes the system feel intelligent is how context flows between them, how conflicts get resolved, and how handoffs happen without losing intent. Building this taught me that 'AI Engineering' is really 'systems engineering for intelligence.'",
      futureImprovements: [
        "Add visual agent-to-agent communication graph",
        "Support custom agent roles defined by the user",
        "Integrate code execution sandboxes for live testing",
        "Add a 'replay' mode to review how agents reached a decision",
        "Open the orchestration layer as a standalone SDK",
      ],
    },
  },
];

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];
export const supportingProjects = projects.filter((p) => !p.featured);
