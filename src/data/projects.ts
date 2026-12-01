export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    slug: "andan-davao",
    title: "Andan-Davao",
    category: "Local discovery",
    description:
      "A guide to the food, culture, and hidden corners of Davao, built to load fast and read well on a phone.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    href: "https://github.com/Rald011/Andan-Davao",
  },
  {
    slug: "connectapp",
    title: "connectapp",
    category: "Realtime messaging",
    description:
      "A real-time chat app with sign-in, presence, and threads that stay in sync across devices.",
    tags: ["React", "Firebase", "Realtime"],
    href: "https://github.com/Rald011/connectapp",
  },
  {
    slug: "focusmode",
    title: "FocusMode",
    category: "Productivity",
    description:
      "A focus timer that blocks distractions and tracks streaks, with a dashboard that stays out of the way.",
    tags: ["React", "Pomodoro", "UX"],
    href: "https://github.com/Rald011/FocusMode",
  },
  {
    slug: "student-card-app",
    title: "student-card-app",
    category: "Campus tool",
    description:
      "A digital student ID with QR check-in, offline records, and an admin panel for verifying students.",
    tags: ["Next.js", "Supabase", "QR"],
    href: "https://github.com/Rald011/student-card-app",
  },
];
