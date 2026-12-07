import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import CodingProfiles from "@/components/CodingProfiles";
import Contact from "@/components/Contact";
import StackingGame from "@/components/StackingGame";
import Footer from "@/components/Footer";

const introSessionKey = "avinash-portfolio-intro-seen";
const PortfolioIntro = lazy(() => import("@/components/PortfolioIntro"));

const Index = () => {
  const [showIntro, setShowIntro] = useState(
    () => sessionStorage.getItem(introSessionKey) !== "true",
  );
  const [showPortfolio, setShowPortfolio] = useState(
    () => sessionStorage.getItem(introSessionKey) === "true",
  );
  const portfolioRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showIntro) sessionStorage.setItem(introSessionKey, "true");

    const portfolio = portfolioRef.current;
    if (!portfolio) return;
    if (showPortfolio) portfolio.removeAttribute("inert");
    else portfolio.setAttribute("inert", "");
  }, [showIntro, showPortfolio]);

  const revealPortfolio = useCallback(() => {
    setShowPortfolio(true);
  }, []);

  const completeIntro = useCallback(() => {
    sessionStorage.setItem(introSessionKey, "true");
    setShowPortfolio(true);
    setShowIntro(false);
  }, []);

  return (
    <>
      <div
        ref={portfolioRef}
        className={`portfolio-page-content min-h-screen bg-background ${showPortfolio ? "" : "portfolio-page-intro-hidden"}`}
        aria-hidden={!showPortfolio}
      >
        <Navbar />
        <Hero showIdCard={showPortfolio} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <CodingProfiles />
        <Contact />
        <StackingGame />
        <Footer />
      </div>
      {showIntro && (
        <Suspense fallback={<div className="portfolio-intro-loading" aria-hidden="true" />}>
          <PortfolioIntro onComplete={completeIntro} onReveal={revealPortfolio} />
        </Suspense>
      )}
    </>
  );
};

export default Index;
