// Technology ecosystem data — drives the Technology section's rings.
// Spec requires: AI Core + 4 orbiting rings, each ring = a tech domain.

export interface Technology {
  name: string;
  experience: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  // projects (by id) this tech is used in — rendered in the detail panel
  usedIn: string[];
  primaryUses: string[];
}

export interface TechRing {
  id: string;
  name: string;
  // Color used for orbit ring + node glow (hex)
  color: string;
  // orbit radius multiplier (relative to base unit)
  radius: number;
  // orbit speed (radians per second) — sign determines direction
  speed: number;
  // tilt of the ring's orbital plane (radians)
  tilt: number;
  technologies: Technology[];
}

export const techRings: TechRing[] = [
  {
    id: "ai",
    name: "Artificial Intelligence",
    color: "#4aa8ff",
    radius: 2.4,
    speed: 0.18,
    tilt: 0.05,
    technologies: [
      {
        name: "Machine Learning",
        experience: "Intermediate",
        usedIn: ["emotion-detection", "ai-story-studio"],
        primaryUses: ["Model Training", "Pattern Recognition", "Predictive Systems"],
      },
      {
        name: "Generative AI",
        experience: "Intermediate",
        usedIn: ["ai-story-studio", "ai-smart-comms"],
        primaryUses: ["Content Generation", "LLM Apps", "AI Workflows"],
      },
      {
        name: "Prompt Engineering",
        experience: "Intermediate",
        usedIn: ["ai-story-studio", "ai-smart-comms"],
        primaryUses: ["Prompt Design", "Context Optimization", "Conversational AI"],
      },
      {
        name: "Computer Vision",
        experience: "Intermediate",
        usedIn: ["emotion-detection"],
        primaryUses: ["Face Detection", "Expression Analysis", "Real-time Vision"],
      },
      {
        name: "TensorFlow",
        experience: "Beginner",
        usedIn: ["emotion-detection"],
        primaryUses: ["Model Building", "Inference Pipelines"],
      },
      {
        name: "DeepFace",
        experience: "Intermediate",
        usedIn: ["emotion-detection"],
        primaryUses: ["Facial Analysis", "Emotion Recognition"],
      },
    ],
  },
  {
    id: "programming",
    name: "Programming",
    color: "#22d3ee",
    radius: 3.2,
    speed: -0.14,
    tilt: -0.08,
    technologies: [
      {
        name: "Python",
        experience: "Intermediate",
        usedIn: ["ai-story-studio", "ai-smart-comms", "emotion-detection"],
        primaryUses: ["AI Development", "Automation", "Backend", "Machine Learning"],
      },
      {
        name: "SQL",
        experience: "Intermediate",
        usedIn: ["ai-smart-comms"],
        primaryUses: ["Database Design", "Queries", "Data Storage"],
      },
      {
        name: "C",
        experience: "Intermediate",
        usedIn: [],
        primaryUses: ["Fundamentals", "Algorithms", "Systems Programming"],
      },
      {
        name: "Git",
        experience: "Intermediate",
        usedIn: ["ai-story-studio", "ai-smart-comms", "emotion-detection"],
        primaryUses: ["Version Control", "Collaboration"],
      },
      {
        name: "GitHub",
        experience: "Intermediate",
        usedIn: ["ai-story-studio", "ai-smart-comms", "emotion-detection"],
        primaryUses: ["Code Hosting", "CI/CD", "Open Source"],
      },
    ],
  },
  {
    id: "development",
    name: "Development",
    color: "#8b5cf6",
    radius: 4.0,
    speed: 0.10,
    tilt: 0.12,
    technologies: [
      {
        name: "React",
        experience: "Intermediate",
        usedIn: ["ai-story-studio"],
        primaryUses: ["Frontend", "Component Architecture", "Web Apps"],
      },
      {
        name: "Node.js",
        experience: "Beginner",
        usedIn: [],
        primaryUses: ["Backend", "APIs", "Tooling"],
      },
      {
        name: "HTML5",
        experience: "Intermediate",
        usedIn: ["ai-story-studio", "ai-smart-comms"],
        primaryUses: ["Semantic Markup", "Web Structure"],
      },
      {
        name: "CSS3",
        experience: "Intermediate",
        usedIn: ["ai-story-studio", "ai-smart-comms"],
        primaryUses: ["Layout", "Styling", "Responsive Design"],
      },
      {
        name: "JavaScript",
        experience: "Intermediate",
        usedIn: ["ai-story-studio"],
        primaryUses: ["Interactivity", "Web Apps", "Frontend Logic"],
      },
      {
        name: "Streamlit",
        experience: "Intermediate",
        usedIn: ["ai-smart-comms"],
        primaryUses: ["AI Apps", "Rapid Prototyping", "Data UIs"],
      },
    ],
  },
  {
    id: "cloud-data",
    name: "Cloud & Data",
    color: "#a78bfa",
    radius: 4.8,
    speed: -0.08,
    tilt: -0.18,
    technologies: [
      {
        name: "Microsoft Azure AI",
        experience: "Beginner",
        usedIn: [],
        primaryUses: ["Cloud AI Services", "Cognitive APIs"],
      },
      {
        name: "Google Cloud AI",
        experience: "Beginner",
        usedIn: [],
        primaryUses: ["Cloud ML", "Vertex AI"],
      },
      {
        name: "NumPy",
        experience: "Intermediate",
        usedIn: ["emotion-detection", "ai-story-studio"],
        primaryUses: ["Numerical Computing", "Array Ops"],
      },
      {
        name: "Pandas",
        experience: "Intermediate",
        usedIn: ["emotion-detection"],
        primaryUses: ["Data Analysis", "DataFrames", "Cleaning"],
      },
      {
        name: "Power BI",
        experience: "Beginner",
        usedIn: [],
        primaryUses: ["Dashboards", "Reporting", "Visualization"],
      },
    ],
  },
];

export const allTechnologies = techRings.flatMap((ring) =>
  ring.technologies.map((t) => ({ ...t, ringId: ring.id, ringColor: ring.color }))
);
