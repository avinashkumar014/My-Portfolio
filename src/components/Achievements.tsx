import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Award, Code2, Users } from "lucide-react";

const achievements = [
  {
    icon: Code2,
    title: "1000+ DSA Problems Solved",
    desc: "Consistent problem-solving on LeetCode and GeeksforGeeks across arrays, trees, graphs, and dynamic programming.",
  },
  {
    icon: Users,
    title: "Core Coordinator – SCOIT",
    desc: "Led technical events and workshops as Core Coordinator of the SCOIT Technical Club at BIET Jhansi.",
  },
  {
    icon: Award,
    title: "Internship Completion",
    desc: "Successfully completed a Web Development internship at AD Infocom Systems with commendation.",
  },
];

export default function Achievements() {
  const [ref, visible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="achievements" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto max-w-4xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-gradient">Achievements</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid gap-6 md:grid-cols-3">
          {achievements.map((achievement, index) => (
            <article
              key={achievement.title}
              className={`achievement-card ${visible ? "achievement-card-visible" : ""}`}
              style={{ transitionDelay: visible ? `${index * 120}ms` : "0ms" }}
            >
              <div className="achievement-icon">
                <achievement.icon className="h-7 w-7" strokeWidth={1.8} />
              </div>
              <h3>{achievement.title}</h3>
              <p>{achievement.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
