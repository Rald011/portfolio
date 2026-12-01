export type ProfileLink = {
  label: string;
  href: string;
};

export type ProfileShot = {
  slug: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const github: ProfileLink = {
  label: "GitHub",
  href: "https://github.com/Rald011",
};

export const profile = {
  name: "Jerald James Patiag",
  shortName: "Jerald Patiag",
  role: "Information Technology student in Davao City",
  availability: "Open to internships and side projects",
  city: "Davao City, Philippines",
  timezone: "Asia/Manila",
  now: [
    {
      label: "Studying",
      value: "BS Information Technology, second year, Holy Cross of Davao College",
    },
    {
      label: "Building",
      value: "Andam Davao, a disaster preparedness app for Davao City",
    },
    { label: "Based in", value: "Davao City, Philippines" },
  ],
  about: [
    "I'm a second-year Information Technology student in Davao City. I work in Java, Kotlin, and JavaScript. So far I have built Android apps, desktop apps in Java Swing, and web projects, including a Pomodoro app for my human-computer interaction class.",
    "I like projects where the person using them matters as much as the code.",
  ],
  email: "jeraldjamespatiag18@gmail.com",
  resume: "/resume.pdf",
  heroShots: [
    {
      slug: "connectapp",
      title: "connectapp",
      src: "/projects/connectapp/feed.webp",
      alt: "The Connect home feed, with a row of trending hashtags and two posts",
      width: 600,
      height: 1295,
    },
    {
      slug: "focusmode",
      title: "FocusMode",
      src: "/projects/focusmode/timer.webp",
      alt: "FocusMode showing a 25:00 focus timer with Reset, Start, and Skip buttons",
      width: 600,
      height: 1290,
    },
    {
      slug: "connectapp",
      title: "connectapp",
      src: "/projects/connectapp/login.webp",
      alt: "The Connect login screen, with email and password fields",
      width: 600,
      height: 955,
    },
  ] satisfies ProfileShot[],
};
