import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import GithubActivity from "@/components/GithubActivity";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal variant="fade">
        <About />
      </Reveal>
      <Reveal variant="plain">
        <Projects />
      </Reveal>
      <Reveal variant="rise">
        <GithubActivity />
      </Reveal>
      <Reveal variant="rise">
        <Skills />
      </Reveal>
      <Reveal variant="rise">
        <Contact />
      </Reveal>
    </>
  );
}
