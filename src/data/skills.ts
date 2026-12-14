export type SkillGroup = {
  group: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    group: "Languages",
    items: ["Java", "Kotlin", "JavaScript", "Python", "C++", "HTML", "CSS"],
  },
  {
    group: "Frameworks",
    items: ["Jetpack Compose", "Next.js", "React", "Tailwind CSS"],
  },
  {
    group: "Tools",
    items: ["Android", "Firebase", "Git", "GitHub", "Node.js", "GitHub Actions"],
  },
  {
    group: "Concepts",
    items: ["Unit testing", "User interface and user experience design", "Usability heuristics"],
  },
];
