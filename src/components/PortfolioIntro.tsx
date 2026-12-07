import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./PortfolioIntro.css";

type IntroPhase = "fall" | "bounce" | "hold" | "exit";

const technologies = ["React.js", "Node.js", "Java", "MongoDB"];
const qrPattern = [
  "111111100",
  "100000101",
  "101110101",
  "101110100",
  "101110101",
  "100000100",
  "111111101",
  "001010010",
  "110001111",
];

function DecorativeQr() {
  return (
    <span className="identity-qr" aria-hidden="true">
      {qrPattern.flatMap((row, rowIndex) =>
        [...row].map((cell, columnIndex) => (
          <span
            className={cell === "1" ? "identity-qr-cell identity-qr-cell-on" : "identity-qr-cell"}
            key={`${rowIndex}-${columnIndex}`}
          />
        )),
      )}
    </span>
  );
}

export default function PortfolioIntro({
  onComplete,
  onReveal,
}: {
  onComplete: () => void;
  onReveal: () => void;
}) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<IntroPhase>(prefersReducedMotion ? "hold" : "fall");

  useEffect(() => {
    if (phase !== "hold") return;

    const timer = window.setTimeout(
      () => {
        onReveal();
        setPhase("exit");
      },
      prefersReducedMotion ? 700 : 2000,
    );
    return () => window.clearTimeout(timer);
  }, [phase, prefersReducedMotion, onReveal]);

  const handleCardAnimationComplete = () => {
    if (phase === "fall") setPhase("bounce");
    else if (phase === "bounce") setPhase("hold");
  };

  return (
    <motion.div
      className="portfolio-intro"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: phase === "exit" ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.25 : 0.8, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (phase === "exit") onComplete();
      }}
    >
      <div className="intro-light intro-light-one" aria-hidden="true" />
      <div className="intro-light intro-light-two" aria-hidden="true" />

      <button className="intro-skip" type="button" onClick={onComplete}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>

      <div className="intro-stage">
        <motion.article
          className="identity-card"
          initial={
            prefersReducedMotion
              ? false
              : {
                  y: "-115vh",
                  rotateX: 28,
                  rotateY: -19,
                  rotateZ: 8,
                  opacity: 0,
                  scale: 0.92,
                }
          }
          animate={phase}
          variants={{
            fall: {
              y: 0,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              opacity: 1,
              scale: 1,
              transition: prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: 1.65, ease: [0.18, 0.82, 0.24, 1] },
            },
            bounce: {
              y: [0, -13, 0],
              rotateZ: [0, 1.2, 0],
              transition: { duration: 0.72, times: [0, 0.38, 1], ease: [0.2, 0.7, 0.3, 1] },
            },
            hold: {
              y: 0,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              transition: { duration: 0.12 },
            },
            exit: prefersReducedMotion
              ? { opacity: 1, transition: { duration: 0.01 } }
              : {
                  x: "-28vw",
                  y: -14,
                  scale: 0.68,
                  rotateX: -4,
                  rotateY: -12,
                  rotateZ: -6,
                  opacity: 0.8,
                  transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] },
                },
          }}
          onAnimationComplete={handleCardAnimationComplete}
          aria-label="Avinash Kumar, software developer"
        >
          <div className="identity-card-topline">
            <span className="identity-monogram">AK</span>
            <span className="identity-card-label">DIGITAL IDENTITY</span>
            <span className="identity-card-index">NO. 0426</span>
          </div>

          <div className="identity-photo-wrap">
            <img src="/image.jpeg" alt="Avinash Kumar" className="identity-photo" />
            <span className="identity-photo-tag">PORTFOLIO / 2026</span>
          </div>

          <div className="identity-card-content">
            <p className="identity-designation">SOFTWARE DEVELOPER</p>
            <h1 className="identity-name">Avinash Kumar</h1>
            <p className="identity-specialty">Full Stack Developer</p>

            <div className="identity-technologies" aria-label="Technologies">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="identity-facts">
              <div>
                <span>EXPERIENCE</span>
                <strong>4+ Months</strong>
              </div>
              <div>
                <span>DSA SOLVED</span>
                <strong>1,000+</strong>
              </div>
              <DecorativeQr />
            </div>

            <div className="identity-card-footer">
              <span>Turning Ideas<br />into Reality.</span>
              <span className="identity-footer-rule" />
              <span className="identity-footer-mark">AK&nbsp; / &nbsp;DEV</span>
            </div>
          </div>
        </motion.article>
      </div>

      <p className="intro-footnote" aria-hidden="true">
        A LITTLE INTRODUCTION <span>—</span> AVINASH KUMAR
      </p>
    </motion.div>
  );
}
