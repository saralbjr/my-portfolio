import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Marquee from "@/components/kinetic/Marquee";
import { skillCategories } from "@/data/skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={skillCategories.map((c) => c.category)} />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Blog />
      <Contact />
    </>
  );
}
