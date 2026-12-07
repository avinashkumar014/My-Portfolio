import {
  ArrowDown,
  ArrowRight,
  Code2,
  Coffee,
  Download,
  Github,
  Rocket,
  Sparkles,
} from "lucide-react";

const codeLines = [
  { number: "01", content: <><span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}</> },
  { number: "02", content: <>&nbsp;&nbsp;name: <span className="code-green">&quot;Avinash Kumar&quot;</span>,</> },
  { number: "03", content: <>&nbsp;&nbsp;stack: [<span className="code-green">&quot;React&quot;</span>, <span className="code-green">&quot;Node.js&quot;</span>],</> },
  { number: "04", content: <>&nbsp;&nbsp;focus: <span className="code-green">&quot;Building useful things&quot;</span>,</> },
  { number: "05", content: <>&nbsp;&nbsp;learning: <span className="code-yellow">&quot;AI + everything&quot;</span>,</> },
  { number: "06", content: <>&nbsp;&nbsp;available: <span className="code-orange">true</span></> },
  { number: "07", content: <>{"}"};</> },
];

const technologies = [
  { label: "React", icon: "⚛", className: "tech-react" },
  { label: "JavaScript", icon: "JS", className: "tech-js" },
  { label: "Node.js", icon: "⬡", className: "tech-node" },
  { label: "Java", icon: "♨", className: "tech-java" },
  { label: "MongoDB", icon: "◆", className: "tech-mongo" },
];

export default function Hero({ showIdCard }: { showIdCard: boolean }) {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-blue" aria-hidden="true" />
      <div className="hero-glow hero-glow-purple" aria-hidden="true" />
      <div className="hero-stars" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-status">
            <span className="hero-status-role"><Code2 size={17} /> Full-Stack Developer</span>
            <span className="hero-status-divider" />
            <span className="hero-availability"><span /> Available for opportunities</span>
          </div>

          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 className="hero-title">
            Avinash <span>Kumar</span>
          </h1>
          <p className="hero-description">
            Building intelligent software that solves real-world problems with{" "}
            <span className="hero-highlight-blue">Java</span>,{" "}
            <span className="hero-highlight-cyan">MERN</span>, and{" "}
            <span className="hero-highlight-purple">AI</span>.
          </p>

          <div className="hero-actions">
            <a className="hero-button hero-button-primary" href="#contact">
              <Rocket size={18} />
              Hire Me
              <ArrowRight size={17} />
            </a>
            <a
              className="hero-button hero-button-outline"
              href="https://github.com/avinashkumar014"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={19} />
              View GitHub
            </a>
            <a
              className="hero-button hero-button-outline"
              href="https://drive.google.com/file/d/1a7LevWZbuUcTuRf4N58GNJuBb1BqMveQ/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={18} />
              Resume
            </a>
          </div>

          <div className="hero-proof">
            <div className="hero-tech-list" aria-label="Technology stack">
              {technologies.map((technology) => (
                <span
                  className={`hero-tech-icon ${technology.className}`}
                  key={technology.label}
                  title={technology.label}
                  aria-label={technology.label}
                >
                  {technology.icon}
                </span>
              ))}
            </div>
            <span className="hero-proof-divider" />
            <div className="hero-stat">
              <span className="hero-stat-icon">🏆</span>
              <span><strong>1000+</strong><small>DSA Problems</small></span>
            </div>
            <span className="hero-proof-divider" />
            <div className="hero-stat">
              <span className="hero-stat-icon">✦</span>
              <span><strong>Always</strong><small>Learning daily</small></span>
            </div>
          </div>
        </div>

        <div className="hero-art" aria-label="Animated developer workstation illustration">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-orbit-dot" />

          {technologies.map((technology, index) => (
            <div
              className={`hero-float-card hero-float-card-${index + 1} ${technology.className}`}
              key={technology.label}
              aria-hidden="true"
            >
              <span>{technology.icon}</span>
              <small>{technology.label}</small>
            </div>
          ))}

          <div className="hero-plant" aria-hidden="true">
            <span className="plant-leaf plant-leaf-one" />
            <span className="plant-leaf plant-leaf-two" />
            <span className="plant-leaf plant-leaf-three" />
            <span className="plant-stem" />
            <span className="plant-pot" />
          </div>

          <div className="hero-laptop">
            <div className="laptop-screen-frame">
              <div className="laptop-screen">
                <div className="editor-topbar">
                  <div className="editor-dots"><i /><i /><i /></div>
                  <span>developer.js</span>
                  <Sparkles size={13} />
                </div>
                <div className="editor-code">
                  <div className="editor-sidebar"><i /><i /><i /><i /><i /></div>
                  <div className="editor-lines">
                    {codeLines.map((line) => (
                      <div className="editor-line" key={line.number}>
                        <span className="line-number">{line.number}</span>
                        <code>{line.content}</code>
                      </div>
                    ))}
                    <div className="editor-cursor" />
                  </div>
                </div>
                <div className="editor-statusbar">
                  <span><span className="status-dot" /> Ready to build</span>
                  <span>UTF-8&nbsp; · &nbsp;JavaScript</span>
                </div>
              </div>
            </div>
            <div className="laptop-base"><span /></div>
            <div className="laptop-trackpad" />
            <div className="laptop-shadow" />
          </div>

          <div className="hero-mug" aria-hidden="true">
            <Code2 size={31} />
            <span />
          </div>
          <article
            className={`hero-id-card ${showIdCard ? "hero-id-card-active" : ""}`}
            aria-label="Avinash Kumar, software developer ID card"
          >
            <div className="hero-id-card-heading">
              <span>AK</span>
              <small>DEVELOPER ID</small>
            </div>
            <img src="/image.jpeg" alt="Avinash Kumar" />
            <div className="hero-id-card-content">
              <p>SOFTWARE DEVELOPER</p>
              <h2>Avinash Kumar</h2>
              <span className="hero-id-card-role">Full Stack Developer</span>
              <div className="hero-id-card-tech">
                {["React.js", "Node.js", "Java", "MongoDB"].map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <div className="hero-id-card-footer">
                <span>4+ Months&nbsp; · &nbsp;1,000+ DSA</span>
                <span className="hero-id-card-qr" aria-hidden="true"><i /><i /><i /><i /><i /></span>
              </div>
            </div>
          </article>
          <div className="hero-art-caption"><Coffee size={14} /> fueled by curiosity</div>
        </div>
      </div>

      <a className="hero-scroll" href="#about" aria-label="Scroll to about section">
        <span>Scroll to explore</span>
        <ArrowDown size={16} />
      </a>
      <div className="hero-wave" aria-hidden="true" />
    </section>
  );
}
