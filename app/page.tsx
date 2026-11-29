import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import CelestialBackground from "./components/CelestialBackground";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <div className="relative min-h-screen selection:bg-[var(--accent-gold)] selection:text-black">
      {/* 1. Full-screen Celestial Background with smooth 0.5s cross-fade */}
      <CelestialBackground />

      {/* 2. Celestial Cursor Sparkle Trail (dark mode only, fine pointer only) */}
      <CustomCursor />

      {/* 3. Sticky Navbar with far top-right ThemeToggle on all screens */}
      <Navbar />

      <main className="flex flex-col relative z-10">
        {/* 4. Celestial Hero with smooth entry */}
        <ScrollReveal direction="up" delay={50}>
          <Hero />
        </ScrollReveal>

        {/* 5. Sticky Notes About Me & Technical Skills */}
        <ScrollReveal direction="up" delay={100}>
          <About />
        </ScrollReveal>

        {/* 6. Constellation Projects Archive */}
        <ScrollReveal direction="up" delay={100}>
          <Projects />
        </ScrollReveal>

        {/* 7. Celestial Correspondence Contact Form */}
        <ScrollReveal direction="up" delay={100}>
          <Contact />
        </ScrollReveal>
      </main>

      {/* 8. Celestial Journal Footer */}
      <Footer />
    </div>
  );
}
