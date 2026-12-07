import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Code2 } from "lucide-react";

const skillGroups = [
  {
    title: "Languages",
    skills: ["Java", "C", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
    icon: "{ }",
    subtitle: "Programming Languages I Use",
  },
  {
    title: "Frameworks",
    skills: ["React", "Node.js", "Express.js", "Tailwind CSS"],
    icon: "</>",
    subtitle: "Modern Frameworks & Libraries",
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL"],
    icon: "DB",
    subtitle: "Data Storage & Management",
  },
  {
    title: "Core CS",
    skills: ["DSA", "OOPS", "REST APIs", "OS", "DBMS", "Computer Networks"],
    icon: "CS",
    subtitle: "Computer Science Fundamentals",
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "VS Code"],
    icon: "TO",
    subtitle: "Developer Productivity Tools",
  },
  {
    title: "AI Tools",
    skills: ["OpenAI API", "ChatGPT", "GitHub Copilot", "Grok", "NotebookLM"],
    icon: "AI",
    subtitle: "AI Assistants & Integrations",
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

export default function Skills() {
  const [ref, visible] = useScrollAnimation<HTMLDivElement>();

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

        <div className="neon-skills-panel">
          <div className="neon-skills-orb" aria-hidden="true" />
          <div className="neon-skills-header">
            <div className="neon-skills-heading-icon"><Code2 size={42} strokeWidth={2.4} /></div>
            <div>
              <h3>Technical Skills</h3>
              <p>Languages, frameworks and tools I use</p>
            </div>
          </div>

          <div className="neon-skill-grid">
            {skillGroups.map((group, index) => (
              <article
                key={group.title}
                className={`neon-skill-group ${visible ? "neon-skill-group-visible" : ""}`}
                style={{ transitionDelay: visible ? `${index * 90}ms` : "0ms" }}
              >
                <div className="neon-skill-category">
                  <span className="neon-category-icon">{group.icon}</span>
                  <div>
                    <h4>{group.title}</h4>
                    <p>{group.subtitle}</p>
                  </div>
                </div>
                <div className="neon-skill-pills">
                  {group.skills.map((skill) => (
                    <span className="neon-skill-pill" key={skill}>
                      {skillIcons[skill] ? (
                        <img
                          className="neon-tech-logo neon-tech-image"
                          src={skillIcons[skill]}
                          alt=""
                          loading="lazy"
                        />
                      ) : (
                        <b className="neon-tech-logo">
                          {skillFallbackIcons[skill] || skill.slice(0, 2).toUpperCase()}
                        </b>
                      )}
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
