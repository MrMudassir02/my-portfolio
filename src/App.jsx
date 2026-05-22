import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollTopButton from "./components/ScrollTopButton";
import initScrollReveal from "./utils/scrollReveal";

export default function App() {
  useEffect(() => {
    // Small delay so DOM is fully painted before we observe
    const timer = setTimeout(() => initScrollReveal(), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ background: "var(--bg)", color: "var(--text)", minHeight: "100vh" }}>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollTopButton />
    </div>
  );
}
