export type ProfileLink = {
  label: string;
  href: string;
};

export const siteUrl = "https://patiag.vercel.app";

export const siteRepo = "https://github.com/Rald011/portfolio";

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
    "I'm a second-year Information Technology student in Davao City. I work in Java, Kotlin, JavaScript, and Python. So far I have built Android apps and web projects.",
    "I like projects where the person using them matters as much as the code.",
  ],
  email: "jeraldjamespatiag18@gmail.com",
  resume: "/resume.pdf",
};
