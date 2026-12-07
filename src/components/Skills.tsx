import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Code2 } from "lucide-react";

const skillGroups = [
  {
    title: "Languages",
    skills: ["Java", "C", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
  },
  {
    title: "Frameworks",
    skills: ["React", "Node.js", "Express.js", "Tailwind CSS"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Core CS",
    skills: ["DSA", "OOPS", "REST APIs", "OS", "DBMS", "Computer Networks"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "VS Code"],
  },
  {
    title: "AI Tools",
    skills: ["OpenAI API", "ChatGPT", "GitHub Copilot", "Grok", "NotebookLM"],
  },
];

const skillIcons: Record<string, string> = {
  Java: "/skills/java-original.svg",
  C: "/skills/c-original.svg",
  JavaScript: "/skills/javascript-original.svg",
  TypeScript: "/skills/typescript-original.svg",
  HTML: "/skills/html5-original.svg",
  CSS: "/skills/css3-original.svg",
  SQL: "/skills/mysql-original.svg",
  React: "/skills/react-original.svg",
  "Node.js": "/skills/nodejs-original.svg",
  "Express.js": "/skills/express-original.svg",
  "Tailwind CSS": "/skills/tailwindcss-original.svg",
  MongoDB: "/skills/mongodb-original.svg",
  MySQL: "/skills/mysql-original.svg",
  Git: "/skills/git-original.svg",
  GitHub: "/skills/github-original.svg",
  Postman: "/skills/postman-original.svg",
  "VS Code": "/skills/vscode-original.svg",
};

const skillFallbackIcons: Record<string, string> = {
  DSA: "DS",
  OOPS: "OO",
  "REST APIs": "API",
  OS: "OS",
  DBMS: "DB",
  "Computer Networks": "NW",
  "OpenAI API": "AI",
  ChatGPT: "CG",
  "GitHub Copilot": "CP",
  Grok: "GX",
  NotebookLM: "NL",
};

const skillDescriptions: Record<string, string> = {
  Java: "Object-oriented programming for reliable application development.",
  C: "A foundational language for understanding programming and memory.",
  JavaScript: "The language behind interactive, dynamic web experiences.",
  TypeScript: "Typed JavaScript for safer, more maintainable applications.",
  HTML: "Semantic structure for accessible web pages.",
  CSS: "Responsive layouts, visual design, and polished interfaces.",
  SQL: "Querying and managing relational data.",
  React: "Component-based interfaces built for responsive user experiences.",
  "Node.js": "JavaScript runtime for server-side applications and APIs.",
  "Express.js": "Lightweight framework for building REST APIs with Node.js.",
  "Tailwind CSS": "Utility-first styling for fast, consistent UI development.",
  MongoDB: "Document database for flexible application data.",
  MySQL: "Relational database for structured data and queries.",
  DSA: "Problem solving with data structures and algorithms.",
  OOPS: "Object-oriented design principles for organized software.",
  "REST APIs": "Designing and integrating resource-based web services.",
  OS: "Operating system concepts including processes and memory.",
  DBMS: "Database design, transactions, and data management.",
  "Computer Networks": "Networking fundamentals and communication protocols.",
  Git: "Version control for tracking and collaborating on code.",
  GitHub: "Hosting code and collaborating through repositories.",
  Postman: "Testing and exploring API requests and responses.",
  "VS Code": "Everyday editor for writing and debugging code.",
  "OpenAI API": "Integrating generative AI capabilities into applications.",
  ChatGPT: "AI assistant for research, ideation, and development workflows.",
  "GitHub Copilot": "AI-assisted coding and development workflows.",
  Grok: "AI assistant for research and technical exploration.",
  NotebookLM: "AI-powered research and source organization.",
};

const skills = skillGroups.flatMap((group) =>
  group.skills.map((name) => ({
    name,
    category: group.title,
    icon: skillIcons[name],
    fallbackIcon: skillFallbackIcons[name] || name.slice(0, 2).toUpperCase(),
    description: skillDescriptions[name],
  })),
);

export default function Skills() {
  const [ref, visible] = useScrollAnimation<HTMLDivElement>();
  const [selectedSkillName, setSelectedSkillName] = useState("React");
  const selectedSkill = skills.find((skill) => skill.name === selectedSkillName) ?? skills[0];

  return (
    <section id="skills" className="section-padding bg-secondary/30">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
          My <span className="text-gradient">Skills</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="neon-skills-panel tech-stack-panel">
          <div className="neon-skills-orb" aria-hidden="true" />
          <div className="skills-overview">
            <p className="skills-overview-heading">Stack Overview</p>
            <div className="skills-overview-grid">
              {skillGroups.map((group, index) => (
                <article
                  className={`skills-overview-card ${visible ? "skills-overview-card-visible" : ""}`}
                  key={group.title}
                  style={{ transitionDelay: visible ? `${index * 80}ms` : "0ms" }}
                >
                  <h4>{group.title}</h4>
                  <div className="skills-overview-tags">
                    {group.skills.map((skill) => (
                      <span className="skills-overview-tag" key={skill}>
                        {skillIcons[skill] ? (
                          <img src={skillIcons[skill]} alt="" loading="lazy" />
                        ) : (
                          <b>{skillFallbackIcons[skill] || skill.slice(0, 2).toUpperCase()}</b>
                        )}
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="neon-skills-header">
            <div className="neon-skills-heading-icon"><Code2 size={42} strokeWidth={2.4} /></div>
            <div>
              <h3>Explore in 3D</h3>
              <p>Hover, tap, or focus a key to explore</p>
            </div>
          </div>

          <div className="tech-stack-selection" aria-live="polite" aria-atomic="true">
            <span className="tech-stack-selection-icon">
              {selectedSkill.icon ? (
                <img src={selectedSkill.icon} alt="" />
              ) : (
                selectedSkill.fallbackIcon
              )}
            </span>
            <span>
              <strong>{selectedSkill.name}</strong>
              <small>{selectedSkill.description}</small>
            </span>
            <span className="tech-stack-selection-category">{selectedSkill.category}</span>
          </div>

          <div className="tech-keyboard-stage">
            <div className="tech-keyboard-glow" aria-hidden="true" />
            <div className="tech-keyboard">
              <div className="tech-keyboard-grid">
                {skills.map((skill, index) => (
                  <button
                    className={`tech-keycap ${selectedSkill.name === skill.name ? "tech-keycap-selected" : ""}`}
                    key={skill.name}
                    type="button"
                    aria-label={`${skill.name}, ${skill.category}`}
                    aria-pressed={selectedSkill.name === skill.name}
                    title={skill.name}
                    style={{ animationDelay: `${(index % 6) * 55}ms` }}
                    onPointerEnter={() => setSelectedSkillName(skill.name)}
                    onFocus={() => setSelectedSkillName(skill.name)}
                    onClick={() => setSelectedSkillName(skill.name)}
                  >
                    {skill.icon ? (
                      <img src={skill.icon} alt="" loading="lazy" />
                    ) : (
                      <span className="tech-keycap-fallback">{skill.fallbackIcon}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
