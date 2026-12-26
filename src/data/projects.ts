import { siteRepo } from "@/data/profile";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type ProjectExplodedView = {
  caption?: string;
  layers: [string, string, string, string];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  year?: string;
  status?: string;
  context?: string;
  repo?: string;
  demo?: string;
  paper?: string;
  paperLabel?: string;
  links?: { label: string; href: string }[];
  about?: string[];
  features?: string[];
  images?: ProjectImage[];
  explodedView?: ProjectExplodedView;
  bisayaDemo?: { code: string; output: string; typingEffect?: boolean };
};

export const projects: Project[] = [
  {
    slug: "andam-davao",
    title: "Andam Davao",
    category: "Disaster preparedness",
    year: "2026",
    context: "Group project, forked from daku48/Andam-Davao",
    description:
      "An Android disaster preparedness app for Davao City, built with Kotlin and Jetpack Compose. Residents sign in with email or Google, find evacuation centers on an OpenStreetMap map with live Firestore status, save personal emergency contacts, and get push alerts. It shows cached data when offline.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "OpenStreetMap", "Android"],
    repo: "https://github.com/Rald011/Andam-Davao",
    paper: "/papers/Andam-Davao-Documentation.pdf",
    paperLabel: "Documentation (PDF)",
    explodedView: {
      caption: "How the app is layered",
      layers: [
        "App: Kotlin, Jetpack Compose",
        "Auth: Firebase, email and Google",
        "Data: Firestore, Realtime Database",
        "Alerts: Firebase Cloud Messaging",
      ],
    },
    links: [
      {
        label: "Latest release",
        href: "https://github.com/Rald011/Andam-Davao/releases/latest",
      },
    ],
    about: [
      "Andam Davao helps residents prepare for disasters and find evacuation centers. Its tagline is 'Be Ready. Be Safe. Be Andam.'",
      "Unit tests cover the core logic: center sorting, time handling, location, weather parsing, and JSON storage. CI runs the tests, lint, and a debug APK build.",
      "Statuses are live from Firestore, but evacuation center and announcement data is sample data, not DRRMO-verified, and a pilot with local disaster management offices is planned before any public release.",
      "This is a fork, and I wrote most of its commits. I built the offline cache and shared ViewModel, moved the map to OpenStreetMap, added push notification support, and wrote the unit tests and the GitHub Actions workflow. In v1.4.0 I added required sign-in with email and Google, a My Emergency Contacts screen synced to the user's account (Firebase Realtime Database), per-account favorites, a collapsed map legend, and a camera that fits all centers on open. I also did a hardening pass: accessibility (48dp touch targets, tab and toggle semantics, status labels, saveable filters), performance (diffed map markers, memoized list state, gated background polling), moving UI strings into resources, Firebase security rules tests, a release CI build, and fixes for lifecycle handling, time parsing, URL allowlisting, phone normalization, and XSS.",
      "Three of my pull requests (#14, #15, and #16) were merged into the original repo.",
    ],
    features: [
      "Evacuation center map and directory, with live Open, Full, Closed, and Unknown status from Firebase Firestore",
      "OpenStreetMap-based map, so no API key or billing account is needed",
      "Push notifications for public alerts",
      "Live Davao weather, tap-to-dial emergency hotlines, and preparedness guides that work offline",
      "Real distances with nearest-first sorting, plus status-colored map markers",
      "An offline cache that shows the last good data, with a 'saved data' banner and Retry, when there is no network",
      "Required sign-in with email or Google",
      "My Emergency Contacts: add, edit, and delete, synced to the account",
      "Light and dark mode, with a System, Light, or Dark switch",
      "Account deletion that re-authenticates first and tries to restore data if a later step fails",
      "Map legend starts collapsed, and the camera fits all evacuation centers on open",
      "Admin dashboard with a mobile layout, hosted on Vercel, for publishing announcements that are pushed once each",
      "Automatic GDACS disaster alerts: a GitHub Actions job runs every 30 minutes and writes to Firestore, and Urgent and Emergency alerts go out by Firebase push to the public_alerts topic on an alarm channel",
      "Manual demo-alert workflow for live presentations",
    ],
    images: [
      {
        src: "/projects/andam-davao/v162-home-light.webp",
        alt: "The Andam Davao home screen in light mode, with shortcuts, center search, and a 7-day Davao City forecast",
        caption: "Home, light mode",
        width: 720,
        height: 1624,
      },
      {
        src: "/projects/andam-davao/v162-home-dark.webp",
        alt: "The same Andam Davao home screen in dark mode",
        caption: "Home, dark mode",
        width: 720,
        height: 1624,
      },
      {
        src: "/projects/andam-davao/v162-map.webp",
        alt: "A Davao City OpenStreetMap with colored evacuation center markers",
        caption: "Evacuation map",
        width: 720,
        height: 1624,
      },
      {
        src: "/projects/andam-davao/v162-centers.webp",
        alt: "The evacuation centers list, with status filters, capacity, occupancy, and verification time",
        caption: "Centers directory",
        width: 720,
        height: 1624,
      },
      {
        src: "/projects/andam-davao/v162-contacts.webp",
        alt: "The My Emergency Contacts screen with one sample contact",
        caption: "Emergency contacts",
        width: 720,
        height: 1624,
      },
      {
        src: "/projects/andam-davao/v162-settings.webp",
        alt: "The settings screen, with account actions and a System, Light, or Dark theme choice",
        caption: "Settings",
        width: 720,
        height: 1624,
      },
      {
        src: "/projects/andam-davao/v162-dashboard.webp",
        alt: "The admin dashboard on a phone, showing an evacuation center record",
        caption: "Admin dashboard",
        width: 720,
        height: 1309,
      },
    ],
  },
  // TODO: add a screenshot of the live playground at
  // /projects/bisaya-lang/playground.webp, then list it under images.
  {
    slug: "bisaya-lang",
    title: "Bisaya-lang",
    category: "Programming language",
    year: "2026",
    context: "Personal project",
    description:
      "A small programming language with Bisaya (Cebuano) keywords, written in Python from scratch, with a playground that runs in the browser.",
    stack: ["Python", "Pyodide", "pytest", "GitHub Pages"],
    repo: "https://github.com/Rald011/bisaya-lang",
    demo: "https://rald011.github.io/bisaya-lang/",
    bisayaDemo: {
      code: 'isulat("Maayong buntag, kalibutan!")',
      output: "Maayong buntag, kalibutan!",
      typingEffect: true,
    },
    about: [
      "Bisaya-lang is a programming language whose keywords are Bisaya words: himo declares a variable, kung and kung dili make a decision, samtang loops, buhat defines a function, and ibalik returns a value.",
      "I wrote the lexer, a recursive-descent parser, and a tree-walking interpreter in Python. It supports indentation-based blocks, functions, recursion, and error messages written in Bisaya. A pytest suite of 60 tests covers the three stages.",
      "The playground runs the same Python interpreter in the browser with Pyodide, so there is no server. It is hosted for free on GitHub Pages.",
    ],
    features: [
      "A lexer that handles indentation, comments, strings, and numbers",
      "A recursive-descent parser with correct operator precedence",
      "Variables, if and else chains, while loops, functions, and recursion",
      "Error messages in Bisaya, with line numbers for syntax errors",
      "A command-line runner and an interactive REPL",
      "An online playground with built-in examples such as factorial and FizzBuzz",
    ],
  },
  {
    slug: "focusmode",
    title: "FocusMode",
    category: "Productivity",
    year: "2026",
    context: "Team project, May 2026",
    description:
      "A single-screen Pomodoro dashboard for students, built with HTML, CSS, and JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Rald011/FocusMode",
    paper: "/papers/FocusMode_HCI101.pdf",
    demo: "https://focusmode-rho.vercel.app/",
    images: [
      {
        src: "/projects/focusmode/timer.webp",
        alt: "FocusMode on a phone, showing the 25:00 focus timer with Reset, Start, and Skip buttons",
        caption: "Timer",
        width: 600,
        height: 1290,
      },
      {
        src: "/projects/focusmode/ambient.webp",
        alt: "FocusMode scrolled down, showing the task list, session streak, ambient sound choices, durations, and today's stats",
        caption: "Tasks, sounds, and stats",
        width: 600,
        height: 1273,
      },
    ],
    about: [
      "Students struggle to concentrate with constant phone alerts and cluttered productivity tools. FocusMode keeps a timer, a task list, and background sound on one screen, so there is no switching between apps.",
      "It was a team project with four classmates, completed in May 2026. The paper covers the problem, objectives, proposed solution, and interface designs.",
    ],
    features: [
      "A focus timer with three stages: focus, 25 minutes by default; short break, 5 minutes; and long break, 15 minutes. The lengths can be adjusted, and the timer moves from one stage to the next on its own.",
      "A task checklist beside the timer, so study goals are logged without leaving the screen",
      "Four background sounds generated in the browser with the Web Audio API, so there are no audio files to download: lo-fi, rain, white noise, and fire crackle",
      "Daily stats for sessions, tasks, and minutes, plus a streak indicator",
      "A clock and a rotating motivational quote at the top of the screen",
      "Saves progress in the browser, so it survives a refresh, with no install or login",
    ],
  },
  {
    slug: "connectapp",
    title: "connectapp",
    category: "Social feed",
    year: "2026",
    description:
      "An Android social feed app built with Java and Kotlin, with Firebase Authentication for email log-in and sign-up with a username and a Cloud Firestore feed for posts, likes and comments.",
    stack: [
      "Java",
      "Kotlin",
      "Firebase Authentication",
      "Cloud Firestore",
      "Android",
      "GitHub Actions",
    ],
    repo: "https://github.com/Rald011/connectapp",
    features: [
      "Sign up with a username, email, and password, then log in with email using Firebase Authentication",
      "Create posts in a Cloud Firestore feed, like and unlike them, add comments with a comment count, and delete your own posts with a long press",
      "Firestore security rules only allow users to delete their own posts and likes",
      "GitHub Actions builds the APK",
      "Share and Trending are interface placeholders for now",
    ],
    images: [
      {
        src: "/images/campus-splash.png",
        alt: "The Connect splash screen, showing the app logo of a cross linked to four colored dots",
        caption: "Splash screen",
        width: 1080,
        height: 2436,
      },
      {
        src: "/images/campus-login.png",
        alt: "The Connect login screen, with the app logo, username, email and password fields, and Log In and Create Account buttons",
        caption: "Login",
        width: 1080,
        height: 2436,
      },
      {
        src: "/images/campus-home.png",
        alt: "The Connect home feed, with trending hashtags, posts with like and comment counts, a create post button and a bottom navigation bar",
        caption: "Home feed",
        width: 1080,
        height: 2436,
      },
      {
        src: "/images/campus-new-post.png",
        alt: "The new post dialog, with a text box, a 500 character counter, and Cancel and Post buttons",
        caption: "New post",
        width: 1080,
        height: 2436,
      },
      {
        src: "/images/campus-comments.png",
        alt: "The comments sheet, listing three comments above a text box and a Send button",
        caption: "Comments",
        width: 1080,
        height: 2436,
      },
    ],
  },
  {
    slug: "portfolio",
    title: "This portfolio",
    category: "Frontend",
    year: "2026",
    context: "Personal project",
    description:
      "The site you are reading: a portfolio built with Next.js and React, styled with hand-written CSS instead of a component library.",
    stack: ["Next.js", "React", "Hand-written CSS"],
    repo: siteRepo,
    about: [
      "I designed and built this portfolio as a frontend piece: a tile-and-dock layout, a small design system in hand-written CSS, and no UI framework.",
    ],
    features: [
      "A design system in hand-written CSS: a light and dark indigo palette, Bricolage Grotesque headings with Figtree body text, flat project text, and rounded tiles and screenshot docks instead of a component library.",
      "Accessibility: a skip link, visible focus styles, reduced-motion support, enlarged touch targets on small screens, a focus-trapped mobile menu, and ARIA state on toggles.",
      "Performance: static pages, a small set of client components, self-hosted fonts through next/font, optimized WebP screenshots through next/image, and generated Open Graph images.",
    ],
  },
];
