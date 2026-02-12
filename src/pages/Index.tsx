import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services"; // Import Services component
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Journey from "@/components/sections/Journey";
import Achievements from "@/components/sections/Achievements";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";
import DotGrid from "@/components/effects/DotGrid";

import ClickSpark from "@/components/animations/ClickSpark";

const Index = () => {
  return (
    <ClickSpark
      sparkColor='#fff'
      sparkSize={10}
      sparkRadius={15}
      sparkCount={8}
      duration={400}
    >
      <div className="min-h-screen bg-black text-white relative">
        <DotGrid />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Services />
          <Projects />
          <Skills />
          <Journey />
          <Achievements />
          <Gallery />
          <Contact />
        </main>
        <Footer />
      </div>
    </ClickSpark>
  );
};

export default Index;
