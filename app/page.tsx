"use client";
import Image from "next/image";
import Avatar from "../public/ava.webp";
import Dummy from "../public/dummy.png";
import UPN from "../public/logo-upn.png";
import Logo from "../public/logo accent.png";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { faCircle } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import LoopText from "./components/LoopText";
import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

library.add(fab, fas);
export default function Home() {
  const highlightTextAnimated = () => {
    useEffect(() => {
      const target = document.getElementById("highlightTextAnimated");
      if (!target) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            target.classList.add("highlight-animate");
            observer.unobserve(target); // agar animasinya sekali aja
          }
        },
        { threshold: 0.6 } // trigger saat 60% elemen kelihatan
      );

      observer.observe(target);

      return () => observer.disconnect();
    }, []);
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
