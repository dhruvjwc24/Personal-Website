import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Experiences from "./components/Experiences";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Footer from "./components/Footer";
import SectionWrapper from "./components/Global/SectionWrapper";

import "./index.css";

function App() {
  return (
    <div className="relative overflow-x-clip">
      <div className="grain" aria-hidden="true" />
      <NavBar />
      <main>
        <HeroSection />
        <SectionWrapper id="about" number="01" heading="About">
          <About />
        </SectionWrapper>
        <SectionWrapper id="experience" number="02" heading={<>Selected <span className="italic">experience</span></>} bleed>
          <Experiences />
        </SectionWrapper>
        <SectionWrapper id="projects" number="03" heading={<>Things I’ve <span className="italic">built</span></>} bleed>
          <Projects />
        </SectionWrapper>
        <SectionWrapper id="skills" number="04" heading="Toolkit">
          <Skills />
        </SectionWrapper>
        <SectionWrapper id="education" number="05" heading="Education">
          <Education />
        </SectionWrapper>
      </main>
      <Footer />
    </div>
  );
}

export default App;
