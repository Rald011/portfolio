import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/ScrollEffects";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jerald James Patiag, Information Technology Student and Developer",
  description:
    "Portfolio of Jerald James Patiag, an Information Technology student in Davao City who builds Android and web projects.",
};

const bootScript = `
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    if (!sessionStorage.getItem("intro-played")) {
      root.setAttribute("data-intro", "1");
      sessionStorage.setItem("intro-played", "1");
    }
  } catch (e) {}
})();
`;

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${archivo.variable} ${sourceSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ScrollEffects />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
