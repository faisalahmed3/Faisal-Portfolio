"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { ScrollProvider, scrollToTarget } from "@/lib/scroll";
import { RevealObserver } from "./ui/Reveal";
import { Navigation } from "./Navigation";
import { Hero } from "./hero/Hero";

// Everything below the fold is code-split so the first load stays light.
const About = dynamic(() => import("./sections/About").then((m) => m.About));
const Skills = dynamic(() => import("./sections/Skills").then((m) => m.Skills));
const Work = dynamic(() => import("./sections/Work").then((m) => m.Work));
const Certifications = dynamic(() => import("./sections/Certifications").then((m) => m.Certifications));
const Experience = dynamic(() => import("./sections/Experience").then((m) => m.Experience));
const Achievements = dynamic(() => import("./sections/Achievements").then((m) => m.Achievements));
const Contact = dynamic(() => import("./sections/Contact").then((m) => m.Contact));
const Footer = dynamic(() => import("./sections/Contact").then((m) => m.Footer));

export function App() {
  // Sections are code-split, so a "/#work" link (e.g. back from /projects) has to wait for its target.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id || id === "top") return;
    let tries = 0;
    const t = window.setInterval(() => {
      if (document.getElementById(id) || tries++ > 30) {
        window.clearInterval(t);
        if (document.getElementById(id)) window.setTimeout(() => scrollToTarget(id), 350);
      }
    }, 100);
    return () => window.clearInterval(t);
  }, []);

  return (
    <ScrollProvider>
      <RevealObserver />
      <a href="#about" className="skip">
        Skip to content
      </a>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Certifications />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </ScrollProvider>
  );
}