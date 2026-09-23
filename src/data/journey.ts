// Journey — immersive cinematic fly-through content.
// 4 chapters, first-person narrative, 120-180 words each.
// The story tells how curiosity evolved into a passion for AI.

export interface JourneyChapter {
  id: string;
  // Short chapter title (displayed subtly)
  title: string;
  // First-person narrative — 120-180 words. Natural, human, authentic.
  body: string[];
  // The emotion this chapter should evoke
  emotion: string;
  // Color palette for this chapter's atmosphere
  palette: {
    bg: string;       // background base color
    accent: string;   // primary accent
    particle: string; // particle/visual element color
    glow: string;     // ambient glow color (rgba)
  };
}

export const journeyChapters: JourneyChapter[] = [
  {
    id: "curiosity",
    title: "Curiosity Started Everything",
    emotion: "Wonder",
    body: [
      "Before I ever wrote a line of code, there was a question.",
      "AI was everywhere. ChatGPT was on everyone's lips. People were amazed, scared, fascinated. I was something else — curious. Not about what it could do, but about how it worked underneath.",
      "\"How does this actually work?\" That question wouldn't leave me alone. While others used these tools, I kept opening them up in my mind, trying to see the machinery behind the magic.",
      "Curiosity became a quiet obsession. I knew I couldn't stay on the outside looking in. I wanted to understand — really understand — what made intelligence possible inside a machine.",
      "So I made a choice. I chose to study Artificial Intelligence & Data Science. Not because it was popular. Because that single question deserved an answer, and I wanted to be the one to find it.",
    ],
    palette: {
      bg: "#02040a",
      accent: "#4aa8ff",
      particle: "#7dd3fc",
      glow: "rgba(74,168,255,0.35)",
    },
  },
  {
    id: "learning",
    title: "Learning Opened New Doors",
    emotion: "Discovery",
    body: [
      "When I finally stepped into the world of AI, I realized how much I didn't know.",
      "It was bigger than I imagined. Machine Learning. Deep Learning. Computer Vision. NLP. Generative AI. LLMs. AI Agents. Every door I opened revealed ten more behind it. Instead of feeling overwhelmed, I felt awake.",
      "I started with the fundamentals — the math, the algorithms, the ideas that made all of this possible. Slowly, the noise became structure. Patterns emerged. I could see how pieces fit together.",
      "And somewhere in the middle of all that learning, a new question surfaced. Quieter at first, then impossible to ignore.",
      "\"Instead of only using AI... why can't I build one?\"",
      "That question changed everything. I wasn't just studying AI anymore. I was preparing to create it.",
    ],
    palette: {
      bg: "#040a14",
      accent: "#22d3ee",
      particle: "#67e8f9",
      glow: "rgba(34,211,238,0.4)",
    },
  },
  {
    id: "building",
    title: "Learning Through Building",
    emotion: "Excitement",
    body: [
      "Once I decided to build, the classroom stopped being enough.",
      "I went looking for the real thing. Workshops. New technologies. Certifications. Anything that would teach me what a course couldn't. I started building — not to finish, but to understand.",
      "Every project became an experiment. Every bug became a teacher. Every problem became an excuse to learn something nobody had handed me.",
      "Somewhere along the way, the questions I asked started to change. It wasn't \"can I build this?\" anymore. It became:",
      "\"Can Artificial Intelligence solve this real-world problem?\"",
      "That shift mattered more than any certificate. I wasn't chasing completion. I was chasing impact. And every small thing I built felt like proof that curiosity, paired with effort, could turn into something that actually worked.",
    ],
    palette: {
      bg: "#060a18",
      accent: "#3b82f6",
      particle: "#93c5fd",
      glow: "rgba(59,130,246,0.45)",
    },
  },
  {
    id: "future",
    title: "Building the Future",
    emotion: "Purpose",
    body: [
      "Today, I don't just see problems. I see them through the lens of what AI could become.",
      "When I look at a real-world challenge, my mind starts asking questions. Where is the pattern? Where is the data? Where could intelligence make this better, faster, more human?",
      "I don't want to be just another AI Engineer. I want to build intelligent systems that solve meaningful problems — systems that make someone's life genuinely better.",
      "What makes me different isn't the list of technologies I've learned. It's the mindset I bring. Curiosity first. Continuous learning always. And the belief that AI should improve people's lives, not just impress them.",
      "This journey started with one question. It's still going. And honestly — this is only the beginning.",
    ],
    palette: {
      bg: "#040a18",
      accent: "#4aa8ff",
      particle: "#bae6fd",
      glow: "rgba(74,168,255,0.5)",
    },
  },
];

// Portal entrance content
export const portalContent = {
  title: "Every AI Engineer has an origin.",
  question: "Would you like to discover mine?",
  button: "Enter My World",
};

// Outro content — seamless return to portfolio
export const outroContent = {
  line1: "You've traveled through my curiosity.",
  line2: "Now see what it built.",
};
