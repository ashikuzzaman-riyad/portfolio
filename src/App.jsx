import React from "react";
import Navbar from "./components/Navbar.jsx";
import HomeSection from "./components/HomeSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import ServicesSection from "./components/ServicesSecation.jsx";
import SkillsSection from "./components/SkillsSection.jsx";

function App() {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-950 to-black text-white">
      <Navbar />
      <main>
        <section id="home">
          <HomeSection />
        </section>

        <section id="about">
          <AboutSection />
        </section>
        <section id="skills">
          <SkillsSection></SkillsSection>
        </section>
        <section id="projects">
          <ProjectsSection />
        </section>
        <section id="services">
          {" "}
          <ServicesSection></ServicesSection>{" "}
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer></Footer>
    </div>
  );
}

export default App;
