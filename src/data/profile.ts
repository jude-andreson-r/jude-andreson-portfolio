// Central profile / identity data for the portfolio.
// All UI components read from this file — never hardcode identity in JSX.

export const profile = {
  name: "JUDE ANDRESON",
  firstName: "Jude",
  lastName: "Andreson",
  initials: "JA",
  role: "Artificial Intelligence Engineer",
  shortRole: "AI Engineer",
  tagline: "Transforming ideas into intelligent AI solutions.",
  location: "Coimbatore, Tamil Nadu, India",
  email: "thambu977@gmail.com",
  phone: "812-293-3858",
  linkedin: "https://linkedin.com/in/jude-andreson",
  github: "https://github.com/Jude-Andreson",
  resumeUrl: "/Jude_Andreson_AI_Engineer_Resume.pdf",
  portfolioSource: "https://github.com/Jude-Andreson/ai-portfolio",
  // Spelled-exactly-as-spec version (spec uses "Jude Amerson" — we keep Anderson from resume).
  about: {
    intro:
      "I'm Jude Andreson, an Artificial Intelligence & Data Science undergraduate who enjoys transforming ideas into intelligent solutions.",
    body: [
      "I love exploring Generative AI, Machine Learning, and Computer Vision to solve real-world challenges. Whether it's building AI-powered applications, designing intelligent workflows, or experimenting with emerging technologies, I'm always looking for ways to turn curiosity into something practical and meaningful.",
      "I believe the best way to learn is by building. Every project I create helps me grow as an engineer, strengthen my problem-solving skills, and move one step closer to creating AI that truly makes an impact.",
    ],
  },
  education: {
    institution: "SNS College of Technology",
    location: "Coimbatore, India",
    degree: "Bachelor of Engineering in Artificial Intelligence & Data Science",
    expectedGraduation: "2027",
    cgpa: "8.2 / 10",
  },
} as const;

export type Profile = typeof profile;
