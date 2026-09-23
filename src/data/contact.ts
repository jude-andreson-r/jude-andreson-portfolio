// Contact section data — drives the final CTA.
// Spec: empty fields must be hidden gracefully; availability comes from config.

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: string; // lucide icon name
  // If false / empty href, the link is hidden from the UI
  enabled: boolean;
}

export const contact = {
  title: "Let's Build Something Meaningful",
  subtitle:
    "Whether it's an AI product, an innovative idea, a collaboration, or simply a conversation about technology, I'd love to hear from you. Let's create something that makes a real impact.",
  primaryCta: {
    label: "Start a Conversation",
    href: "mailto:thambu977@gmail.com",
  },
  closingMessage: [
    "Thank you for taking the time to explore my journey.",
    "Every project in this portfolio represents curiosity, persistence, and a desire to solve meaningful problems with technology.",
    "If you believe we can build something impactful together, I'd love to hear from you.",
  ],
  availability: [
    "AI Engineering Roles",
    "Machine Learning Projects",
    "Freelance Opportunities",
    "Research Collaborations",
    "Open Source Contributions",
  ],
  socials: [
    {
      id: "email",
      label: "Email",
      href: "mailto:thambu977@gmail.com",
      icon: "Mail",
      enabled: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/jude-andreson",
      icon: "Linkedin",
      enabled: true,
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/Jude-Andreson",
      icon: "Github",
      enabled: true,
    },
    {
      id: "resume",
      label: "Resume",
      href: "/Jude_Andreson_AI_Engineer_Resume.pdf",
      icon: "FileText",
      enabled: true,
    },
    {
      id: "portfolio-source",
      label: "Portfolio Source",
      href: "https://github.com/Jude-Andreson/ai-portfolio",
      icon: "Code2",
      enabled: true,
    },
  ] as SocialLink[],
} as const;
