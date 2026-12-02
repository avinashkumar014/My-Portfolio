import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
  const [ref, visible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div
        ref={ref}
        className={`container mx-auto max-w-4xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Experience & <span className="text-gradient">Education</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="space-y-8">
          {/* Experience */}
          <div
            className={`group rounded-xl border border-primary/20 bg-gradient-to-br from-card to-primary/[0.04] p-6 transition-all duration-700 hover:-translate-y-1 hover:border-primary/45 hover:shadow-lg hover:shadow-primary/10 motion-reduce:transition-none md:p-8 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: visible ? "100ms" : "0ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-105">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Web Development Intern</h3>
                <p className="text-primary font-medium text-sm">AD Infocom Systems • Remote</p>
                <p className="text-muted-foreground text-xs mt-1 mb-3">June 2025 – August 2025</p>
                <ul className="text-muted-foreground marker:text-primary text-sm space-y-2 list-disc list-inside">
                  <li>Developed and maintained responsive web applications using React and Tailwind CSS</li>
                  <li>Collaborated with the team to implement RESTful APIs and database integrations</li>
                  <li>Gained hands-on experience with Git workflows and agile development practices</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div
            className={`group rounded-xl border border-accent/20 bg-gradient-to-br from-card to-accent/[0.05] p-6 transition-all duration-700 hover:-translate-y-1 hover:border-accent/45 hover:shadow-lg hover:shadow-accent/10 motion-reduce:transition-none md:p-8 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: visible ? "280ms" : "0ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 ring-1 ring-accent/20 transition-transform duration-300 group-hover:scale-105">
                <GraduationCap className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">B.Tech – Information Technology</h3>
                <p className="text-primary font-medium text-sm">Bundelkhand Institute of Engineering & Technology, Jhansi</p>
                <p className="text-muted-foreground text-xs mt-1 mb-3">2022 – 2026 • CGPA: 7.72</p>
                <div className="flex flex-wrap gap-2">
                  {["DSA", "Operating Systems", "DBMS", "Computer Networks", "Software Engineering"].map((c) => (
                    <span key={c} className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-xs text-accent">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
