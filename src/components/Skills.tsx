import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Badge } from "@/components/ui/badge";

const skillGroups = [
  {
    title: "Languages",
    skills: ["Java", "C", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
    color: "to-primary/[0.05] border-primary/20 hover:border-primary/45 hover:shadow-primary/10",
    titleColor: "text-primary",
    badgeColor: "border-primary/20 bg-primary/10 text-primary",
  },
  {
    title: "Frameworks",
    skills: ["React", "Node.js", "Express.js", "Tailwind CSS"],
    color: "to-sky-500/[0.05] border-sky-500/20 hover:border-sky-500/45 hover:shadow-sky-500/10",
    titleColor: "text-sky-600 dark:text-sky-400",
    badgeColor: "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL"],
    color: "to-emerald-500/[0.05] border-emerald-500/20 hover:border-emerald-500/45 hover:shadow-emerald-500/10",
    titleColor: "text-emerald-600 dark:text-emerald-400",
    badgeColor: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  {
    title: "Core CS",
    skills: ["DSA", "OOPS", "REST APIs", "OS", "DBMS", "Computer Networks"],
    color: "to-accent/[0.05] border-accent/20 hover:border-accent/45 hover:shadow-accent/10",
    titleColor: "text-accent",
    badgeColor: "border-accent/20 bg-accent/10 text-accent",
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "VS Code"],
    color: "to-indigo-500/[0.05] border-indigo-500/20 hover:border-indigo-500/45 hover:shadow-indigo-500/10",
    titleColor: "text-indigo-600 dark:text-indigo-400",
    badgeColor: "border-indigo-500/20 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  },
  {
    title: "AI Tools",
    skills: ["OpenAI API", "ChatGPT", "GitHub Copilot", "Grok", "NotebookLM"],
    color: "to-fuchsia-500/[0.05] border-fuchsia-500/20 hover:border-fuchsia-500/45 hover:shadow-fuchsia-500/10",
    titleColor: "text-fuchsia-600 dark:text-fuchsia-400",
    badgeColor: "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
  },
];

export default function Skills() {
  const [ref, visible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="skills" className="section-padding bg-secondary/30">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="text-gradient">Skills</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className={`group rounded-xl border bg-gradient-to-br from-card p-6 shadow-sm transition-all duration-700 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none ${
                visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              } ${group.color}`}
              style={{ transitionDelay: visible ? `${index * 100}ms` : "0ms" }}
            >
              <h3 className={`mb-4 font-semibold transition-colors ${group.titleColor}`}>
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className={`text-sm font-normal transition-transform group-hover:scale-[1.02] ${group.badgeColor}`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
