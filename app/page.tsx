import Hero from "@/components/Hero";
import TechTicker from "@/components/TechTicker";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import CodingProfiles from "@/components/CodingProfiles";
import ResumeSection from "@/components/ResumeSection";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TechTicker />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <CodingProfiles />
      <ResumeSection />
      <Contact />
    </>
  );
}
