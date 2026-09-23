// Learning Lab data — 5 knowledge collections.
// Spec: certifications, experiments, research/notes, reading list, community.
// All UI is generated from this file. Adding items requires no UI changes.

export interface Certification {
  id: string;
  provider: string;
  name: string;
  date: string;
  credentialId?: string;
  verificationUrl?: string;
  description?: string;
}

export interface Experiment {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
}

export interface ResearchNote {
  id: string;
  title: string;
  description: string;
  type: "Notes" | "Article" | "Paper" | "Study";
  topics: string[];
  url?: string;
}

export interface ReadingItem {
  id: string;
  title: string;
  author: string;
  type: "Book" | "Course" | "Paper" | "Article";
  status: "Reading" | "Completed" | "Planned";
  notes?: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  type: "Hackathon" | "Workshop" | "Internship" | "Conference" | "Open Source" | "Meetup";
  description: string;
  date?: string;
  url?: string;
}

export interface KnowledgeCollection {
  id: string;
  index: string;
  name: string;
  purpose: string;
  icon: string; // lucide icon name
  items: (Certification | Experiment | ResearchNote | ReadingItem | CommunityEvent)[];
}

export const certifications: Certification[] = [
  {
    id: "cert-nptel-ml",
    provider: "NPTEL",
    name: "Machine Learning",
    date: "2024",
    description:
      "Government-recognized course covering supervised and unsupervised learning, model evaluation, and foundational ML algorithms.",
  },
  {
    id: "cert-azure-ai",
    provider: "Microsoft",
    name: "Azure AI Fundamentals (AI-900)",
    date: "2024",
    credentialId: "Azure AI Fundamentals",
    verificationUrl: "https://learn.microsoft.com/credentials/",
    description:
      "Foundational certification covering Azure AI workloads, responsible AI, and core computer vision / NLP services on Azure.",
  },
];

export const experiments: Experiment[] = [
  {
    id: "exp-prompt-tests",
    title: "Prompt Engineering Tests",
    description:
      "A series of structured experiments comparing different prompt patterns (role-priming, chain-of-thought, few-shot) across the same task to measure output quality and consistency.",
    technologies: ["Python", "LLM", "Prompt Engineering"],
  },
  {
    id: "exp-rag",
    title: "RAG Experiments",
    description:
      "Prototype retrieval-augmented generation pipeline exploring how chunk size, embedding model, and retrieval depth affect answer quality on a small document corpus.",
    technologies: ["Python", "Embeddings", "Vector Search"],
  },
  {
    id: "exp-cv-demos",
    title: "Computer Vision Demos",
    description:
      "A collection of OpenCV mini-demos — face detection, edge detection, motion tracking — built to understand the building blocks before composing them into a real-time system.",
    technologies: ["Python", "OpenCV", "NumPy"],
  },
  {
    id: "exp-llm-compare",
    title: "LLM Comparisons",
    description:
      "Side-by-side evaluation of open and hosted LLMs on the same prompt suite, scoring for instruction-following, tone, and output structure.",
    technologies: ["Python", "Groq", "OpenAI", "Prompt Engineering"],
  },
];

export const researchNotes: ResearchNote[] = [
  {
    id: "note-ml-foundations",
    title: "Machine Learning Foundations",
    description:
      "Personal study notes on supervised vs unsupervised learning, bias-variance tradeoff, common metrics (precision, recall, F1), and model selection heuristics.",
    type: "Notes",
    topics: ["Machine Learning", "Foundations"],
  },
  {
    id: "note-llm-research",
    title: "LLM Research Summary",
    description:
      "Summary of how transformer-based LLMs work — attention, tokenization, context windows, and the practical implications for prompt design.",
    type: "Study",
    topics: ["LLM", "Transformers", "Research"],
  },
  {
    id: "note-system-design",
    title: "System Design for AI Apps",
    description:
      "Notes on designing production AI applications — separating prompt logic from business logic, caching LLM responses, and structuring retrieval pipelines.",
    type: "Notes",
    topics: ["System Design", "AI Engineering"],
  },
];

export const readingList: ReadingItem[] = [
  {
    id: "read-deep-learning",
    title: "Deep Learning",
    author: "Ian Goodfellow et al.",
    type: "Book",
    status: "Reading",
    notes: "Working through the foundational chapters on linear algebra and neural network basics.",
  },
  {
    id: "read-hands-on-ml",
    title: "Hands-On Machine Learning",
    author: "Aurélien Géron",
    type: "Book",
    status: "Reading",
    notes: "Using this as a companion for practical ML implementation alongside theory study.",
  },
  {
    id: "read-attention-paper",
    title: "Attention Is All You Need",
    author: "Vaswani et al.",
    type: "Paper",
    status: "Planned",
    notes: "Foundational transformer paper — planning to read alongside LLM research notes.",
  },
];

export const communityEvents: CommunityEvent[] = [
  {
    id: "intern-unified-mentor",
    title: "Machine Learning Intern",
    type: "Internship",
    description:
      "Remote internship at Unified Mentor focused on machine learning workflows, model experimentation, and applied ML problem-solving.",
    date: "2024",
  },
  {
    id: "intern-apotac",
    title: "Generative AI Intern",
    type: "Internship",
    description:
      "Remote internship at Apotac focused on Generative AI application development, prompt engineering, and LLM-based solution prototyping.",
    date: "2024",
  },
];

export const knowledgeCollections: KnowledgeCollection[] = [
  {
    id: "certifications",
    index: "01",
    name: "Certifications",
    purpose: "Professional certifications validating AI, ML, and cloud fundamentals.",
    icon: "Award",
    items: certifications,
  },
  {
    id: "experiments",
    index: "02",
    name: "Experiments",
    purpose: "Small AI explorations and prototypes that aren't full projects — RAG, prompt tests, CV demos.",
    icon: "FlaskConical",
    items: experiments,
  },
  {
    id: "research",
    index: "03",
    name: "Research & Notes",
    purpose: "Technical notes, study summaries, and research on ML, LLMs, and AI system design.",
    icon: "BookOpen",
    items: researchNotes,
  },
  {
    id: "reading",
    index: "04",
    name: "Reading List",
    purpose: "Books, papers, and courses I'm working through or planning to read.",
    icon: "Library",
    items: readingList,
  },
  {
    id: "community",
    index: "05",
    name: "Community & Experience",
    purpose: "Internships, workshops, hackathons, and community involvement.",
    icon: "Users",
    items: communityEvents,
  },
];
