export type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  href: string;
};

export const projects: Project[] = [
  {
    title: "Project Title",
    description:
      "A modern, responsive web app with clean UI, reusable components, and performance-first architecture.",
    tech: ["React", "Next.js", "Tailwind"],
    image: "/images/gallery-1.png",
    href: "#projects",
  },
  {
    title: "Portfolio Starter",
    description:
      "A sleek portfolio foundation with dark/light mode, scroll animations, and accessible navigation patterns.",
    tech: ["TypeScript", "Framer Motion", "next-themes"],
    image: "/images/gallery-2.png",
    href: "#projects",
  },
  {
    title: "UI Components Pack",
    description:
      "A set of production-ready UI components: cards, modals, forms, and micro-interactions.",
    tech: ["React", "Accessibility", "CSS"],
    image: "/images/profile-2.png",
    href: "#projects",
  },
  {
    title: "Landing Page Kit",
    description:
      "High-converting landing layouts with optimized images and SEO-friendly structure.",
    tech: ["Next.js", "SEO", "Performance"],
    image: "/images/profile-3.png",
    href: "#projects",
  },
];

