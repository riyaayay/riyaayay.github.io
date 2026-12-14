import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Achievements from "./components/Achievements.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";
import BackgroundVideo from "./components/BackgroundVideo.jsx";

function getReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(getReducedMotion);
  const [activeCategory, setActiveCategory] = useState("featured");
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-abyss text-bone">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-bone focus:text-abyss text-sm font-medium"
        >
          Skip to main content
        </a>

        <SmoothScroll
          reducedMotion={reducedMotion}
          scrollProgressRef={scrollProgressRef}
        />

        <BackgroundVideo reducedMotion={reducedMotion} />

        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Projects
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <Skills />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
