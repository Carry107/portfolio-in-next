export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Communication Skills",
  "Adaptability",
] as const;

export type Skill = (typeof skills)[number];

