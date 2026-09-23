// Single source of truth for navigation items.
// Spec: Home, About, Skills, Projects, Journey, Knowledge Archive, Contact.

export interface NavItem {
  id: string;
  label: string;
  // section id used for in-page scroll
  sectionId: string;
}

export const navItems: NavItem[] = [
  { id: "home", label: "Home", sectionId: "home" },
  { id: "about", label: "About", sectionId: "about" },
  { id: "skills", label: "Skills", sectionId: "technology" },
  { id: "projects", label: "Projects", sectionId: "projects" },
  { id: "journey", label: "Journey", sectionId: "journey" },
  { id: "archive", label: "Archive", sectionId: "learning" },
  { id: "contact", label: "Contact", sectionId: "contact" },
];
