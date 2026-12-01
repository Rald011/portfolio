export type SkillGroup = {
  group: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    group: "Languages",
    items: ["Java", "Kotlin", "JavaScript", "C++", "HTML", "CSS"],
  },
  {
    group: "Frameworks",
    items: ["Jetpack Compose", "Next.js", "React", "Tailwind CSS"],
  },
  {
    group: "Tools",
    items: ["Android", "Firebase", "Git", "GitHub"],
  },
  {
    group: "Concepts",
    items: ["Unit testing", "User interface and user experience design", "Usability heuristics"],
  },
  {
    group: "Coursework",
    items: [
      "Data structures and algorithms",
      "Discrete mathematics",
      "Human-computer interaction",
      "Probability and statistics",
    ],
  },
];
