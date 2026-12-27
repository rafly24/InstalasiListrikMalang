import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AuthorityMetrics from "./components/AuthorityMetrics";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Portfolio from "./components/Portfolio";
import Workflow from "./components/Workflow";
import LocationFooter from "./components/LocationFooter";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-white text-[#1E293B]">
        <Navbar lenisRef={lenisRef} />
        <main className="flex-1">
          <Hero lenisRef={lenisRef} />
          <AuthorityMetrics />
          <Services />
          <WhyChooseUs />
          <Portfolio />
          <Workflow />
        </main>
        <LocationFooter />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
